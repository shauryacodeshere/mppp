import { Wallet2, TrendingUp, TrendingDown, ArrowRight, ShieldCheck } from "lucide-react";

export default function RightPanel({ transactions }) {
    const credits = transactions.filter(t => t.amount.startsWith('+'));
    const debits = transactions.filter(t => t.amount.startsWith('-'));

    return (
        <aside className="sticky top-24 space-y-6 hidden lg:block w-80 xl:w-96 pl-6 xl:pl-8 border-l border-slate-200/50 dark:border-zinc-900/50">

            {/* Account Balance Card */}
            <div className="rounded-[2rem] p-6 text-white overflow-hidden relative shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 dark:from-emerald-950 dark:to-zinc-900"></div>
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500 rounded-full mix-blend-overlay filter blur-xl opacity-50"></div>

                <div className="relative z-10 flex flex-col justify-between h-full space-y-6">
                    <div className="flex justify-between items-start">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-slate-300">Total Balance</p>
                            <h2 className="text-4xl font-extrabold tracking-tight">₹45,230</h2>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                            <Wallet2 className="text-white w-5 h-5" />
                        </div>
                    </div>

                    <div className="pt-2">
                        <div className="flex items-center space-x-2">
                            <span className="text-slate-300 text-sm">UPI ID:</span>
                            <span className="font-semibold text-sm">shaurya@okicici</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Monthly Summary */}
            <div className="glass-card rounded-[2rem] p-6 shadow-sm border border-slate-100 dark:border-zinc-900/60 transition-all hover:shadow-md">
                <h3 className="text-lg font-bold text-slate-800 dark:text-zinc-100 mb-5">Monthly Breakdown</h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
                                <TrendingUp className="text-emerald-600 dark:text-emerald-400 w-5 h-5" />
                            </div>
                            <div className="space-y-0.5">
                                <p className="text-sm font-semibold text-slate-700 dark:text-zinc-300">Income</p>
                                <p className="text-xs text-slate-500 dark:text-zinc-400">Total credited</p>
                            </div>
                        </div>
                        <p className="font-bold text-emerald-600 dark:text-emerald-400">+₹85,000</p>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-xl bg-rose-50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-900/30">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-full bg-rose-100 dark:bg-rose-900/50 flex items-center justify-center">
                                <TrendingDown className="text-rose-600 dark:text-rose-400 w-5 h-5" />
                            </div>
                            <div className="space-y-0.5">
                                <p className="text-sm font-semibold text-slate-700 dark:text-zinc-300">Expenses</p>
                                <p className="text-xs text-slate-500 dark:text-zinc-400">Total debited</p>
                            </div>
                        </div>
                        <p className="font-bold text-rose-600 dark:text-rose-400">-₹39,770</p>
                    </div>
                </div>
            </div>

            {/* Security Banner */}
            <div className="rounded-[1.5rem] p-5 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-zinc-800 dark:to-zinc-800/80 border border-blue-100 dark:border-zinc-800 flex items-center space-x-4 group cursor-pointer hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-colors">
                <div className="w-12 h-12 rounded-full bg-white dark:bg-zinc-800 shadow-sm flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <ShieldCheck className="text-indigo-600 dark:text-emerald-400 w-6 h-6" />
                </div>
                <div>
                    <h4 className="font-bold text-sm text-slate-800 dark:text-zinc-100">100% Secure</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Your payments are protected</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 ml-auto group-hover:translate-x-1 group-hover:text-indigo-600 transition-all" />
            </div>

        </aside>
    );
}
