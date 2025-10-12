import { createClient, type GenericCtx } from "@convex-dev/better-auth";
import { convex } from "@convex-dev/better-auth/plugins";
import { betterAuth } from "better-auth";
import { magicLink } from "better-auth/plugins";
import { Resend } from "resend";
import { components } from "./_generated/api";
import type { DataModel } from "./_generated/dataModel";
import { query } from "./_generated/server";
import { env } from "./env";

const resend = new Resend(env.RESEND_API_KEY);

// The component client has methods needed for integrating Convex with Better Auth,
// as well as helper methods for general use.
export const authComponent = createClient<DataModel>(components.betterAuth);

export const createAuth = (
	ctx: GenericCtx<DataModel>,
	{ optionsOnly } = { optionsOnly: false }
) => {
	return betterAuth({
		// disable logging when createAuth is called just to generate options.
		// this is not required, but there's a lot of noise in logs without it.
		logger: {
			disabled: optionsOnly,
		},
		baseURL: env.SITE_URL,
		database: authComponent.adapter(ctx),
		// Configure simple, non-verified email/password to get started
		emailAndPassword: {
			enabled: true,
			requireEmailVerification: false,
		},
		plugins: [
			// The Convex plugin is required for Convex compatibility
			convex(),
			// Magic link authentication with Resend
			magicLink({
				sendMagicLink: async ({ email, url }) => {
					await resend.emails.send({
						from: "onboarding@resend.dev",
						to: email,
						subject: "Your Magic Link",
						html: `
							<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
								<h2>Sign in to your account</h2>
								<p>Click the button below to sign in to your account:</p>
								<a href="${url}" style="display: inline-block; background-color: #0891b2; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; margin: 16px 0;">
									Sign In
								</a>
								<p>Or copy and paste this link into your browser:</p>
								<p style="color: #666; word-break: break-all;">${url}</p>
								<p style="color: #999; font-size: 12px; margin-top: 32px;">This link will expire in 5 minutes.</p>
							</div>
						`,
					});
				},
				expiresIn: 300, // 5 minutes
				disableSignUp: false, // Allow new users to sign up via magic link
			}),
		],
	});
};

// Example function for getting the current user
// Feel free to edit, omit, etc.
export const getCurrentUser = query({
	args: {},
	handler: async (ctx) => authComponent.getAuthUser(ctx),
});
