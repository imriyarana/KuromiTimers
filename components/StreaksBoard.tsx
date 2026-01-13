import React from "react";

const StreaksBoard: React.FC = () => {
    // Mock data for display
    const stats = [
        { label: "Total Mins", value: "1,240", icon: "⏱️" },
        { label: "Hours", value: "20.6", icon: "⌛" },
        { label: "Cycles", value: "42", icon: "🔄" },
        { label: "Breaks", value: "15", icon: "☕" },
        { label: "Streak", value: "05", icon: "🔥" },
        { label: "Progress", value: "85%", icon: "📈" },
    ];

    return (
        <div className="w-full max-w-4xl mt-16">
            <div className="flex items-center gap-4 mb-6 justify-center">
                <div className="h-1 bg-[#b597d6] w-12 rounded-full"></div>
                <h2 className="text-[#4a3b59] font-bold uppercase tracking-wider text-sm">Your Progress</h2>
                <div className="h-1 bg-[#b597d6] w-12 rounded-full"></div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-4 rounded-2xl shadow-sm border border-[#f0e6fa] hover:shadow-md transition-shadow flex flex-col items-center text-center">
                        <div className="text-2xl mb-2">{stat.icon}</div>
                        <div className="text-xs text-[#a68cb8] uppercase font-bold mb-1">
                            {stat.label}
                        </div>
                        <div className="text-2xl font-bold text-[#4a3b59] font-fredoka">
                            {stat.value}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StreaksBoard;
