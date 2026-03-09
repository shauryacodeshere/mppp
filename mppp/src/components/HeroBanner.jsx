export default function HeroBanner() {
    return (
        <div className="relative group overflow-hidden rounded-[2rem] p-8 sm:p-10 mb-10 shadow-2xl mx-4 sm:mx-0 shadow-indigo-500/10 dark:shadow-none border border-white/40 dark:border-zinc-800">
            {/* Background gradients and blobs */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-blue-600 to-indigo-700 dark:from-emerald-800 dark:via-emerald-900 dark:to-emerald-950"></div>

            <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
            <div className="absolute -bottom-24 -left-20 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="text-white space-y-4 max-w-lg text-center sm:text-left">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-xs sm:text-sm font-medium">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                        <span>Pre-approved Offer</span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                        Get instant loans up to <br className="hidden sm:block" /> <span className="text-yellow-300">₹5,00,000</span>
                    </h2>

                    <p className="text-indigo-100 dark:text-emerald-200 text-sm sm:text-base font-medium max-w-sm mx-auto sm:mx-0">
                        Zero processing fee for the first 30 days. No hidden charges. 100% paperless.
                    </p>

                    <button className="mt-4 px-8 py-3.5 bg-white text-indigo-600 dark:bg-zinc-950 dark:text-emerald-400 font-bold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 transform active:scale-95">
                        Check Eligibility
                    </button>
                </div>

                {/* Decorative elements representing graphics */}
                <div className="hidden sm:flex relative w-48 h-48 sm:w-64 sm:h-64 items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-tr from-yellow-300/20 to-white/10 backdrop-blur-3xl rounded-[2.5rem] rotate-12 rotate-[-12deg] transition-transform duration-500 group-hover:rotate-0 border border-white/30"></div>
                    <div className="absolute inset-4 bg-white/10 backdrop-blur-xl rounded-[2rem] -rotate-6 transition-transform duration-500 group-hover:rotate-0 shadow-2xl border border-white/40 flex items-center justify-center">
                        <div className="text-6xl">💸</div>
                    </div>
                </div>
            </div>

            {/* Carousel Dots */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2 z-20">
                <span className="w-6 h-1.5 rounded-full bg-white"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-white/40"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-white/40"></span>
            </div>
        </div>
    );
}
