import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Effect } from "effect";
import { LogIn, Mail } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { useAppForm } from "@/hooks/form";
import { authClient } from "@/lib/auth-client";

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
		onSubmit: async ({ value }) => {
			try {
				await authClient.signIn.magicLink({
					email: value.email,
					callbackURL: "/",
				});
				setIsSuccess(true);
			} catch (err) {
				throw err instanceof Error ? err : new Error("Failed to send magic link");
			}
		},
	});

	if (isSuccess) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 p-6">
				<div className="w-full max-w-md rounded-xl border border-slate-700 bg-slate-800/50 p-8 backdrop-blur-sm">
					<div className="mb-6 flex items-center justify-center">
						<div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/20">
							<Mail className="h-8 w-8 text-cyan-400" />
						</div>
					</div>
					<h2 className="mb-4 text-center font-bold text-2xl text-white">
						Check your email
					</h2>
					<p className="mb-6 text-center text-gray-400">
						We've sent a magic link to{" "}
						<strong className="text-white">{form.state.values.email}</strong>.
						Click the link in the email to sign in.
					</p>
					<button
						className="w-full rounded-lg bg-slate-700 px-4 py-2 text-white transition-colors hover:bg-slate-600"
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
		<div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 p-6">
			<div className="w-full max-w-md rounded-xl border border-slate-700 bg-slate-800/50 p-8 backdrop-blur-sm">
				<div className="mb-6 flex items-center justify-center">
					<div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/20">
						<LogIn className="h-8 w-8 text-cyan-400" />
					</div>
				</div>
				<h1 className="mb-2 text-center font-bold text-3xl text-white">
					Welcome back
				</h1>
				<p className="mb-8 text-center text-gray-400">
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
								<div className="rounded-lg border border-red-500/50 bg-red-500/10 p-3">
									<em className="text-red-400 text-sm" role="alert">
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
					<p className="text-gray-400 text-sm">
						Don't have an account?{" "}
						<button
							className="font-medium text-cyan-400 hover:text-cyan-300"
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
