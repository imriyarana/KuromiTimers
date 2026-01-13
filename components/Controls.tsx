import React from "react";

interface ControlsProps {
    isActive: boolean;
    onToggle: () => void;
    onReset: () => void;
}

const Controls: React.FC<ControlsProps> = ({ isActive, onToggle, onReset }) => {
    return (
        <div className="flex gap-4 mt-8">
            <button
                onClick={onToggle}
                className="px-8 py-3 bg-[#b597d6] text-white font-bold text-lg rounded-2xl shadow-[0_4px_0_#9d7ad2] active:shadow-none active:translate-y-1 transition-all hover:bg-[#c4aee0]"
            >
                {isActive ? "Pause ⏸️" : "Start ▶️"}
            </button>

            <button
                onClick={onReset}
                className="px-6 py-3 bg-[#fdfef8] text-[#4a3b59] font-bold text-lg rounded-2xl border-2 border-[#e6dcf5] shadow-[0_4px_0_#dcd0f0] active:shadow-none active:translate-y-1 transition-all hover:bg-white"
            >
                Reset ↺
            </button>
        </div>
    );
};

export default Controls;
