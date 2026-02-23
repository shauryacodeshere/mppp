import { Search, Mic } from "lucide-react";

export default function SearchBar() {
    return (
        <div className="relative w-full max-w-2xl mx-auto mb-8 px-4 sm:px-0 group">
            <div className="absolute inset-y-0 left-8 sm:left-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
            </div>
            <input
                type="text"
                className="block w-full pl-12 sm:pl-12 pr-12 py-4 sm:py-5 border-none rounded-full glass-card text-base sm:text-lg focus:ring-2 focus:ring-indigo-500/50 focus:outline-none transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] placeholder:text-slate-400 dark:bg-zinc-900/80 dark:text-zinc-100"
                placeholder="Search for people, bills, offers..."
            />
            <button className="absolute inset-y-0 right-6 sm:right-2 pr-4 pl-2 flex items-center hover:text-indigo-600 dark:hover:text-emerald-400 transition-colors">
                <Mic className="h-5 w-5 text-slate-400" />
            </button>
        </div>
    );
}
