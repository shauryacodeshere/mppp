import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import HeroBanner from "./components/HeroBanner";
import QuickActions from "./components/QuickActions";
import ContactsRow from "./components/ContactsRow";
import TransactionsList from "./components/TransactionsList";
import RightPanel from "./components/RightPanel";
import BottomNav from "./components/BottomNav";
import { contacts, transactions, quickActions } from "./data/mockData";

export default function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check system preference on load
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
    }
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 transition-colors duration-300 antialiased selection:bg-indigo-500/30">
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      <main className="max-w-[1400px] mx-auto pt-6 pb-20 sm:pb-12 lg:px-8 xl:px-12 flex flex-col lg:flex-row gap-x-8 xl:gap-x-12">
        {/* Left / Main Content */}
        <div className="flex-1 max-w-4xl w-full mx-auto md:px-0">
          <SearchBar />

          <div className="space-y-4">
            <HeroBanner />
            <QuickActions actions={quickActions} />
            <ContactsRow contacts={contacts} />
            <TransactionsList transactions={transactions} />
          </div>
        </div>

        {/* Right Desktop Panel */}
        <RightPanel transactions={transactions} />
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNav />
    </div>
  );
}
