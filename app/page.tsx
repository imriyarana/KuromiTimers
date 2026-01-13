"use client";

import React, { useState, useEffect, useRef } from "react";
import Timer from "../components/Timer";
import Controls from "../components/Controls";
import ModeSwitcher from "../components/ModeSwitcher";
import TodoList from "../components/TodoList";
import StreaksBoard from "../components/StreaksBoard";

type Mode = "pomodoro" | "shortBreak" | "longBreak";

const MODES = {
  pomodoro: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

export default function Home() {
  const [mode, setMode] = useState<Mode>("pomodoro");
  const [timeLeft, setTimeLeft] = useState(MODES.pomodoro);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const handleModeChange = (newMode: Mode) => {
    setMode(newMode);
    setTimeLeft(MODES[newMode]);
    setIsActive(false);
  };

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(MODES[mode]);
  };

  return (
    <main className="min-h-screen flex flex-col items-center py-12 px-4 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#e6dcf5] rounded-full blur-3xl opacity-40 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#f0e6fa] rounded-full blur-3xl opacity-60 pointer-events-none"></div>

      {/* Branding */}
      <div className="mb-8 text-center z-10">
        <h1 className="text-4xl font-bold text-[#4a3b59] font-fredoka drop-shadow-sm">
          Kuromi Timers 🍇
        </h1>
        <p className="text-[#a68cb8] font-hand text-xl mt-2">
          Soft vibes, sharp focus.
        </p>
      </div>

      {/* Main Content */}
      <div className="z-10 flex flex-col items-center w-full max-w-5xl">
        <ModeSwitcher currentMode={mode} onModeChange={handleModeChange} />

        <Timer timeLeft={timeLeft} mode={mode} />

        <Controls isActive={isActive} onToggle={toggleTimer} onReset={resetTimer} />

        <div className="w-full flex flex-col md:flex-row gap-12 justify-center items-start mt-8">
          <TodoList />
        </div>

        <StreaksBoard />
      </div>

      {/* Footer */}
      <div className="mt-16 text-[#a68cb8] text-sm font-hand">
        Made with love
      </div>
    </main>
  );
}
