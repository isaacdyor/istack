import { Context, Effect } from "effect";
import { authClient } from "@/lib/auth-client";

// Error types
export class MagicLinkError extends Error {
	readonly _tag = "MagicLinkError";
}

// Service
export class AuthService extends Context.Tag("AuthService")<
	AuthService,
	{
		readonly sendMagicLink: (params: {
			email: string;
			callbackURL: string;
		}) => Effect.Effect<void, MagicLinkError>;
	}
>() {}

// Live implementation (production)
export const AuthServiceLive = AuthService.of({
	sendMagicLink: ({ email, callbackURL }) =>
		Effect.tryPromise({
			try: () => authClient.signIn.magicLink({ email, callbackURL }),
			catch: (err) =>
				new MagicLinkError(
					err instanceof Error ? err.message : "Failed to send magic link",
				),
		}),
});
