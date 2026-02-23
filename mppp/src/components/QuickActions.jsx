import { QrCode, UserSquare2, Building2, AtSign, RefreshCcw, Receipt, Smartphone, Gift, ChevronDown } from "lucide-react";

export default function QuickActions({ actions }) {
    // Map string names to Lucide icons
    const getIcon = (iconName, colorClass) => {
        const props = { className: `w-6 h-6 ${colorClass} group-hover:scale-110 transition-transform duration-300` };
        switch (iconName) {
            case "qr-code": return <QrCode {...props} />;
            case "user-square-2": return <UserSquare2 {...props} />;
            case "building-2": return <Building2 {...props} />;
            case "at-sign": return <AtSign {...props} />;
            case "refresh-ccw": return <RefreshCcw {...props} />;
            case "receipt": return <Receipt {...props} />;
            case "smartphone": return <Smartphone {...props} />;
            case "gift": return <Gift {...props} />;
            default: return null;
        }
    };

    return (
        <section className="mb-10 px-4 sm:px-0">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-zinc-400">
                    Transfer Money
                </h3>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-y-8 gap-x-4">
                {actions.map((action) => (
                    <div key={action.id} className="flex flex-col items-center group cursor-pointer">
                        <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-3xl bg-white dark:bg-zinc-900 shadow-[0_4px_12px_rgb(0,0,0,0.05)] dark:shadow-none border flex items-center justify-center border-slate-100 dark:border-zinc-800/60 group-hover:shadow-[0_8px_20px_rgb(0,0,0,0.08)] group-hover:border-indigo-100 dark:group-hover:border-emerald-500/30 transition-all duration-300 transform group-hover:-translate-y-1">
                            <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${action.color}`}></div>
                            {getIcon(action.icon, action.textRef)}
                        </div>
                        <p className="mt-3 text-xs sm:text-sm font-medium text-slate-600 dark:text-zinc-300 text-center max-w-[80px] leading-tight group-hover:text-indigo-600 dark:group-hover:text-emerald-400 transition-colors">
                            {action.name}
                        </p>
                    </div>
                ))}
            </div>

            <button className="mx-auto mt-6 flex items-center justify-center space-x-1.5 px-6 py-2.5 rounded-full glass-card hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors text-slate-500 dark:text-zinc-400 font-medium text-sm group">
                <span>Show More</span>
                <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </button>
        </section>
    );
}
