import { ShoppingBag, Utensils, ShoppingCart, Play, Smartphone, ArrowUpRight, ArrowDownLeft } from "lucide-react";

export default function TransactionsList({ transactions }) {
    const getIcon = (iconName, isCredit) => {
        switch (iconName) {
            case "shopping-bag": return <ShoppingBag className="w-6 h-6" />;
            case "utensils": return <Utensils className="w-6 h-6" />;
            case "shopping-cart": return <ShoppingCart className="w-6 h-6" />;
            case "play": return <Play className="w-6 h-6" />;
            case "smartphone": return <Smartphone className="w-6 h-6" />;
            default: return isCredit ? <ArrowDownLeft className="w-6 h-6" /> : <ArrowUpRight className="w-6 h-6" />;
        }
    };

    return (
        <section className="mb-24 sm:mb-10">
            <div className="flex items-center justify-between mb-6 px-4 py-2 border-b border-slate-100 dark:border-zinc-900">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Recent Transactions
                </h3>
                <button className="px-4 py-1.5 rounded-full text-sm font-semibold bg-indigo-50 dark:bg-emerald-900/30 text-indigo-600 dark:text-emerald-400 hover:bg-indigo-100 dark:hover:bg-emerald-900/50 transition-colors">
                    View All
                </button>
            </div>

            <div className="space-y-3 px-4 sm:px-0">
                {transactions.map((txn) => {
                    const isCredit = txn.amount.startsWith("+");

                    return (
                        <div
                            key={txn.id}
                            className="flex items-center justify-between p-4 rounded-2xl glass-card transition-all duration-300 hover:shadow-md cursor-pointer group hover:bg-slate-50/50 dark:hover:bg-zinc-800/80 hover:border-indigo-100 dark:hover:border-zinc-700"
                        >
                            <div className="flex items-center space-x-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-inner ${txn.color || (isCredit ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400" : "bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400")}`}>
                                    {txn.image ? (
                                        <img src={txn.image} alt={txn.name} className="w-full h-full rounded-full object-cover p-0.5 border-2 border-slate-100 dark:border-zinc-900" />
                                    ) : (
                                        getIcon(txn.icon, isCredit)
                                    )}
                                </div>

                                <div>
                                    <h4 className="text-base font-semibold text-slate-800 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-emerald-400 transition-colors">
                                        {txn.name}
                                    </h4>
                                    <div className="flex items-center space-x-2 mt-0.5">
                                        <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 font-medium">
                                            {txn.type}
                                        </p>
                                        <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                                        <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
                                            {txn.date}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="text-right">
                                <p className={`text-base sm:text-lg font-bold tracking-tight ${isCredit ? 'text-emerald-500 dark:text-emerald-400' : 'text-slate-800 dark:text-zinc-100'}`}>
                                    {txn.amount}
                                </p>
                                <div className="flex items-center justify-end mt-0.5">
                                    <span className="inline-flex items-center justify-center bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded px-1.5 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                                        Paid
                                    </span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
