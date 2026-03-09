import { Home, ScanLine, Receipt, User } from "lucide-react";

export default function BottomNav() {
    return (
        <div className="fixed bottom-0 w-full z-50 md:hidden bottom-nav-glass pb-safe">
            <div className="flex items-center justify-around h-16 px-6 relative">
                <button className="flex flex-col items-center justify-center space-y-1 w-16 group">
                    <div className="p-1 rounded-xl bg-indigo-50 dark:bg-emerald-900/30 text-indigo-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                        <Home className="w-6 h-6 stroke-[2.5px]" />
                    </div>
                    <span className="text-[10px] font-bold text-indigo-600 dark:text-emerald-400">Home</span>
                </button>

                <button className="flex flex-col items-center justify-center space-y-1 w-16 group">
                    <div className="p-1 rounded-xl text-slate-400 dark:text-zinc-500 group-hover:text-slate-600 dark:group-hover:text-slate-300 group-hover:scale-110 transition-all">
                        <ScanLine className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-semibold text-slate-500">Pay</span>
                </button>

                <button className="flex flex-col items-center justify-center space-y-1 w-16 group">
                    <div className="p-1 rounded-xl text-slate-400 dark:text-zinc-500 group-hover:text-slate-600 dark:group-hover:text-slate-300 group-hover:scale-110 transition-all">
                        <Receipt className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-semibold text-slate-500">Bills</span>
                </button>

                <button className="flex flex-col items-center justify-center space-y-1 w-16 group">
                    <div className="p-1 rounded-xl text-slate-400 dark:text-zinc-500 group-hover:text-slate-600 dark:group-hover:text-slate-300 group-hover:scale-110 transition-all">
                        <User className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-semibold text-slate-500">Profile</span>
                </button>
            </div>
        </div>
    );
}
