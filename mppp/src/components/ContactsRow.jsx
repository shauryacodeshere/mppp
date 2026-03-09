import { ChevronRight, Plus } from "lucide-react";

export default function ContactsRow({ contacts }) {
    return (
        <section className="mb-12">
            <div className="flex items-center justify-between mb-6 px-4 py-2 bg-gradient-to-r from-slate-50 to-transparent dark:from-zinc-800/30 rounded-r-3xl">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center">
                    People
                </h3>
                <button className="text-sm font-semibold text-indigo-600 dark:text-emerald-400 flex items-center hover:underline rounded-full hover:bg-indigo-50 dark:hover:bg-emerald-900/30 px-3 py-1 transition-all">
                    View All <ChevronRight className="w-4 h-4 ml-1" />
                </button>
            </div>

            <div className="flex space-x-5 overflow-x-auto hide-scrollbar px-6 pb-6 pt-2 snap-x snap-mandatory">
                <div className="flex-shrink-0 flex flex-col items-center group cursor-pointer w-20 snap-start">
                    <div className="w-16 h-16 rounded-full glass-card border-dashed border-2 border-indigo-200 dark:border-emerald-500/30 flex items-center justify-center mb-3 group-hover:border-indigo-500 dark:group-hover:border-emerald-400 transition-colors shadow-sm">
                        <Plus className="w-7 h-7 text-indigo-500 dark:text-emerald-400" />
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-zinc-300 text-center line-clamp-2 leading-tight group-hover:text-indigo-600">
                        Pay New
                    </p>
                </div>

                {contacts.map((contact) => (
                    <div key={contact.id} className="flex-shrink-0 flex flex-col items-center group cursor-pointer w-20 snap-start transform transition-transform duration-300 hover:-translate-y-2">
                        <div className={`relative w-16 h-16 rounded-full mb-3 shadow-[0_4px_12px_rgb(0,0,0,0.06)] dark:shadow-none border border-slate-100 dark:border-zinc-800 p-0.5 bg-white dark:bg-zinc-900 group-hover:ring-2 ring-indigo-500 ring-offset-2 ring-offset-slate-50 dark:ring-offset-zinc-900 transition-all`}>
                            {contact.image ? (
                                <img
                                    src={contact.image}
                                    alt={contact.name}
                                    className="w-full h-full rounded-full object-cover"
                                />
                            ) : (
                                <div className={`w-full h-full rounded-full flex items-center justify-center ${contact.color}`}>
                                    <span className="font-bold text-lg">{contact.name.charAt(0)}</span>
                                </div>
                            )}
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-zinc-300 text-center leading-tight">
                            {contact.name}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
