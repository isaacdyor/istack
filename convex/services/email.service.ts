import { Context, Effect } from "effect";
import { Resend } from "resend";
import { env } from "../env";

// Error types
export class EmailSendError extends Error {
	readonly _tag = "EmailSendError";
}

// Service
export class EmailService extends Context.Tag("EmailService")<
	EmailService,
	{
		readonly sendMagicLink: (params: {
			email: string;
			url: string;
		}) => Effect.Effect<void, EmailSendError>;
	}
>() {}

// Live implementation (production)
export const EmailServiceLive = EmailService.of({
	sendMagicLink: ({ email, url }) =>
		Effect.tryPromise({
			try: async () => {
				const resend = new Resend(env.RESEND_API_KEY);
				await resend.emails.send({
					from: "isaac@becomeai.app",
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
			catch: (err) =>
				new EmailSendError(
					err instanceof Error ? err.message : "Failed to send email",
				),
		}),
});
