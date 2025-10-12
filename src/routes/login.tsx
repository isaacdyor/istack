import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Effect } from "effect";
import { LogIn, Mail } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { useAppForm } from "@/hooks/form";
import { AuthService, AuthServiceLive } from "@/services/auth.service";

export const Route = createFileRoute("/login")({
	component: LoginPage,
});

const loginSchema = z.object({
	email: z.email("Invalid email address").min(1, "Email is required"),
});

function LoginPage() {
	const navigate = useNavigate();
	const [isSuccess, setIsSuccess] = useState(false);

	const form = useAppForm({
		defaultValues: {
			email: "",
		},
		validators: {
			onChange: loginSchema,
			onMount: loginSchema,
		},
		onSubmit: ({ value }) =>
			AuthService.pipe(
				Effect.andThen((auth) =>
					auth.sendMagicLink({
						email: value.email,
						callbackURL: "/",
					}),
				),
				Effect.tap(() => Effect.sync(() => setIsSuccess(true))),
				Effect.provideService(AuthService, AuthServiceLive),
				Effect.runPromise,
			),
	});

	if (isSuccess) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-background via-muted to-background p-6">
				<div className="w-full max-w-md rounded-xl border border-border bg-card/50 p-8 backdrop-blur-sm">
					<div className="mb-6 flex items-center justify-center">
						<div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
							<Mail className="h-8 w-8 text-primary" />
						</div>
					</div>
					<h2 className="mb-4 text-center font-bold text-2xl text-foreground">
						Check your email
					</h2>
					<p className="mb-6 text-center text-muted-foreground">
						We've sent a magic link to{" "}
						<strong className="text-foreground">
							{form.state.values.email}
						</strong>
						. Click the link in the email to sign in.
					</p>
					<button
						className="w-full rounded-lg bg-secondary px-4 py-2 text-secondary-foreground transition-colors hover:bg-secondary/80"
						onClick={() => {
							setIsSuccess(false);
							form.reset();
						}}
						type="button"
					>
						Try another email
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-background via-muted to-background p-6">
			<div className="w-full max-w-md rounded-xl border border-border bg-card/50 p-8 backdrop-blur-sm">
				<div className="mb-6 flex items-center justify-center">
					<div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
						<LogIn className="h-8 w-8 text-primary" />
					</div>
				</div>
				<h1 className="mb-2 text-center font-bold text-3xl text-foreground">
					Welcome back
				</h1>
				<p className="mb-8 text-center text-muted-foreground">
					Sign in to your account with a magic link
				</p>

				<form
					className="space-y-4"
					onSubmit={(e) => {
						e.preventDefault();
						e.stopPropagation();
						form.handleSubmit();
					}}
				>
					<form.AppField name="email">
						{(field) => (
							<field.TextField
								label="Email address"
								placeholder="you@example.com"
								type="email"
							/>
						)}
					</form.AppField>

					<form.Subscribe selector={(state) => state.errorMap}>
						{(errorMap) =>
							errorMap.onSubmit ? (
								<div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3">
									<em className="text-destructive text-sm" role="alert">
										{String(errorMap.onSubmit)}
									</em>
								</div>
							) : null
						}
					</form.Subscribe>

					<form.Subscribe
						selector={(state) => [state.canSubmit, state.isSubmitting]}
					>
						{([canSubmit, isSubmitting]) => (
							<Button disabled={!canSubmit} type="submit">
								{isSubmitting ? "Sending..." : "Send magic link"}
							</Button>
						)}
					</form.Subscribe>
				</form>

				<div className="mt-6 text-center">
					<p className="text-muted-foreground text-sm">
						Don't have an account?{" "}
						<button
							className="font-medium text-primary hover:text-primary/80"
							onClick={() => navigate({ to: "/signup" })}
							type="button"
						>
							Sign up
						</button>
					</p>
				</div>
			</div>
		</div>
	);
}
