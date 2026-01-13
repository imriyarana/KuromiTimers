import React from "react";

interface TimerProps {
    timeLeft: number; // in seconds
    mode: "pomodoro" | "shortBreak" | "longBreak";
}

const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
};

const Timer: React.FC<TimerProps> = ({ timeLeft, mode }) => {
    return (
        <div className="flex flex-col items-center justify-center py-8 relative">
            {/* Cute decorative elements */}
            <div className="absolute -top-4 -right-4 text-4xl animate-bounce-soft delay-100">🍇</div>
            <div className="absolute bottom-0 -left-8 text-3xl animate-bounce-soft delay-300">💜</div>

            <div className="bg-[#fdfef8] px-12 py-8 rounded-[3rem] card-shadow border-4 border-[#e6dcf5]">
                <h1 className="text-[7rem] leading-none font-bold text-[#4a3b59] select-none text-outline font-fredoka">
                    {formatTime(timeLeft)}
                </h1>
            </div>

            <div className="mt-6 text-xl font-hand text-[#9d7ad2] bg-[#fdfef8] px-6 py-2 rounded-full border-2 border-[#e6dcf5] shadow-sm">
                {mode === "pomodoro" ? "Focus Time! ( •̀ ω •́ )✧" : mode === "shortBreak" ? "Take a sip~ ☕" : "Long Rest... 💤"}
            </div>
        </div>
    );
};

export default Timer;
