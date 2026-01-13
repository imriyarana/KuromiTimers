import React from "react";

interface ModeSwitcherProps {
    currentMode: "pomodoro" | "shortBreak" | "longBreak";
    onModeChange: (mode: "pomodoro" | "shortBreak" | "longBreak") => void;
}

const ModeSwitcher: React.FC<ModeSwitcherProps> = ({ currentMode, onModeChange }) => {
    const modes = [
        { id: "pomodoro", label: "Pomodoro" },
        { id: "shortBreak", label: "Short Break" },
        { id: "longBreak", label: "Long Break" },
    ] as const;

    return (
        <div className="flex gap-3 mb-8 bg-[#f0e6fa] p-2 rounded-full shadow-inner">
            {modes.map((mode) => (
                <button
                    key={mode.id}
                    onClick={() => onModeChange(mode.id)}
                    className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${currentMode === mode.id
                            ? "bg-[#b597d6] text-white shadow-md transform scale-105"
                            : "text-[#4a3b59] hover:bg-[#e6dcf5]"
                        }`}
                >
                    {mode.label}
                </button>
            ))}
        </div>
    );
};

export default ModeSwitcher;
