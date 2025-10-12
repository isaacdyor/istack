import { Link } from "@tanstack/react-router";
import { LogIn, LogOut, Menu, UserPlus } from "lucide-react";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function Header() {
	const [isOpen, setIsOpen] = useState(false);
	const [groupedExpanded, setGroupedExpanded] = useState<
		Record<string, boolean>
	>({});
	const { data: session } = authClient.useSession();

	const handleSignOut = async () => {
		await authClient.signOut();
		setIsOpen(false);
	};

	return (
		<header className="flex items-center justify-between bg-gray-800 p-4 text-white shadow-lg">
			<div className="flex items-center">
				<button
					aria-label="Open menu"
					className="rounded-lg p-2 transition-colors hover:bg-gray-700"
					onClick={() => setIsOpen(true)}
				>
					<Menu size={24} />
				</button>
				<h1 className="ml-4 font-semibold text-xl">
					<Link to="/">
						<img
							alt="TanStack Logo"
							className="h-10"
							src="/tanstack-word-logo-white.svg"
						/>
					</Link>
				</h1>
			</div>

			<div className="flex items-center gap-2">
				{session?.user ? (
					<>
						<span className="hidden text-gray-300 text-sm sm:inline">
							{session.user.email}
						</span>
						<button
							className="flex items-center gap-2 rounded-lg bg-gray-700 px-4 py-2 text-sm transition-colors hover:bg-gray-600"
							onClick={handleSignOut}
						>
							<LogOut size={16} />
							<span className="hidden sm:inline">Sign Out</span>
						</button>
					</>
				) : (
					<>
						<Link
							className="flex items-center gap-2 rounded-lg bg-gray-700 px-4 py-2 text-sm transition-colors hover:bg-gray-600"
							to="/login"
						>
							<LogIn size={16} />
							<span className="hidden sm:inline">Sign In</span>
						</Link>
						<Link
							className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-sm transition-colors hover:bg-cyan-600"
							to="/signup"
						>
							<UserPlus size={16} />
							<span className="hidden sm:inline">Sign Up</span>
						</Link>
					</>
				)}
			</div>
		</header>
	);
}
