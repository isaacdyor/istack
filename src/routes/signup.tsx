import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Mail, UserPlus } from "lucide-react";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export const Route = createFileRoute("/signup")({
	component: SignupPage,
});

function SignupPage() {
	const navigate = useNavigate();
	const [email, setEmail] = useState("");
	const [name, setName] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [isSuccess, setIsSuccess] = useState(false);
	const [error, setError] = useState("");

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		setError("");

		try {
			await authClient.signIn.magicLink({
				email,
				name,
				callbackURL: "/",
			});
			setIsSuccess(true);
		} catch (err) {
			setError(
				err instanceof Error ? err.message : "Failed to send magic link"
			);
		} finally {
			setIsLoading(false);
		}
	};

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
						<strong className="text-white">{email}</strong>. Click the link in
						the email to complete your signup.
					</p>
					<button
						className="w-full rounded-lg bg-slate-700 px-4 py-2 text-white transition-colors hover:bg-slate-600"
						onClick={() => {
							setIsSuccess(false);
							setEmail("");
							setName("");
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
						<UserPlus className="h-8 w-8 text-cyan-400" />
					</div>
				</div>
				<h1 className="mb-2 text-center font-bold text-3xl text-white">
					Create an account
				</h1>
				<p className="mb-8 text-center text-gray-400">
					Sign up with a magic link - no password needed
				</p>

				<form className="space-y-4" onSubmit={handleSubmit}>
					<div>
						<label
							className="mb-2 block font-medium text-gray-300 text-sm"
							htmlFor="name"
						>
							Name
						</label>
						<input
							className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-white placeholder-gray-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:cursor-not-allowed disabled:opacity-50"
							disabled={isLoading}
							id="name"
							onChange={(e) => setName(e.target.value)}
							placeholder="Your name"
							type="text"
							value={name}
						/>
					</div>

					<div>
						<label
							className="mb-2 block font-medium text-gray-300 text-sm"
							htmlFor="email"
						>
							Email address
						</label>
						<input
							className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-white placeholder-gray-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:cursor-not-allowed disabled:opacity-50"
							disabled={isLoading}
							id="email"
							onChange={(e) => setEmail(e.target.value)}
							placeholder="you@example.com"
							required
							type="email"
							value={email}
						/>
					</div>

					{error && (
						<div className="rounded-lg border border-red-500/50 bg-red-500/10 p-3">
							<p className="text-red-400 text-sm">{error}</p>
						</div>
					)}

					<button
						className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-white transition-colors hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-50"
						disabled={isLoading}
						type="submit"
					>
						{isLoading ? (
							<>
								<div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
								Sending...
							</>
						) : (
							<>
								<Mail className="h-5 w-5" />
								Send magic link
							</>
						)}
					</button>
				</form>

				<div className="mt-6 text-center">
					<p className="text-gray-400 text-sm">
						Already have an account?{" "}
						<button
							className="font-medium text-cyan-400 hover:text-cyan-300"
							onClick={() => navigate({ to: "/login" })}
							type="button"
						>
							Sign in
						</button>
					</p>
				</div>
			</div>
		</div>
	);
}
