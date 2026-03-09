import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ isDark, toggleTheme }) {
    return (
        <button
            onClick={toggleTheme}
            className={`
        relative w-14 h-8 flex items-center rounded-full p-1 transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500/50
        ${isDark ? 'bg-indigo-600' : 'bg-slate-300'}
      `}
            aria-label="Toggle Dark Mode"
        >
            <div
                className={`
          flex justify-center items-center w-6 h-6 rounded-full bg-white shadow-md transform transition-transform duration-300 ease-in-out
          ${isDark ? 'translate-x-6' : 'translate-x-0'}
        `}
            >
                {isDark ? (
                    <Moon className="w-3.5 h-3.5 text-indigo-600" />
                ) : (
                    <Sun className="w-3.5 h-3.5 text-amber-500" />
                )}
            </div>
        </button>
    );
}
