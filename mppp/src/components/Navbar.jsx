import { Bell, ChevronDown } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { userProfile } from "../data/mockData";

export default function Navbar({ isDark, toggleTheme }) {
    return (
        <nav className="glass-nav sticky top-0 z-50 px-4 py-3 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Left: Brand */}
                <div className="flex items-center space-x-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                        <span className="text-white font-bold text-xl tracking-tighter">P</span>
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500 dark:from-emerald-400 dark:to-blue-400">
                        PayNow
                    </span>
                </div>

                {/* Center: Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-1">
                    <button className="px-5 py-2.5 rounded-full bg-slate-100 dark:bg-zinc-900 text-indigo-600 dark:text-emerald-400 font-medium transition-colors">
                        Home
                    </button>
                    <button className="px-5 py-2.5 rounded-full hover:bg-slate-50 dark:hover:bg-zinc-800/50 text-slate-600 dark:text-zinc-300 font-medium transition-colors">
                        Transactions
                    </button>
                    <button className="px-5 py-2.5 rounded-full hover:bg-slate-50 dark:hover:bg-zinc-800/50 text-slate-600 dark:text-zinc-300 font-medium transition-colors">
                        Bill Payments
                    </button>
                </div>

                {/* Right: Actions & Profile */}
                <div className="flex items-center space-x-4 sm:space-x-6">
                    <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />

                    <button className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors hidden sm:block">
                        <Bell className="w-5 h-5 text-slate-600 dark:text-zinc-300" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border-2 border-white dark:border-zinc-950"></span>
                    </button>

                    <div className="flex items-center space-x-3 cursor-pointer p-1.5 pr-3 rounded-full hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-zinc-700">
                        <img
                            src={userProfile.avatar}
                            alt={userProfile.name}
                            className="w-9 h-9 rounded-full object-cover border-2 border-indigo-100 dark:border-zinc-800"
                        />
                        <div className="hidden sm:block">
                            <p className="text-sm font-semibold text-slate-800 dark:text-zinc-100">Hey {userProfile.name}</p>
                            <p className="text-xs text-slate-500 dark:text-zinc-400">{userProfile.upiId}</p>
                        </div>
                        <ChevronDown className="w-4 h-4 text-slate-400 hidden sm:block" />
                    </div>
                </div>
            </div>
        </nav>
    );
}
