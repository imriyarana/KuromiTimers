import React, { useState } from "react";

interface Todo {
    id: string;
    text: string;
    completed: boolean;
}

const TodoList: React.FC = () => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [input, setInput] = useState("");

    const addTodo = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        setTodos([...todos, { id: crypto.randomUUID(), text: input, completed: false }]);
        setInput("");
    };

    const toggleTodo = (id: string) => {
        setTodos(todos.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
    };

    const deleteTodo = (id: string) => {
        setTodos(todos.filter(t => t.id !== id));
    };

    return (
        <div className="w-full max-w-md mt-12 relative">
            {/* Notepad styling */}
            <div className="bg-[#fffdf5] p-6 rounded-lg shadow-md border-t-8 border-[#b597d6] relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-4 bg-[#f0e6fa] opacity-50"></div>

                <h3 className="text-[#4a3b59] font-bold text-center mb-4 font-hand text-xl">
                    To-Do List 📝
                </h3>

                <form onSubmit={addTodo} className="flex gap-2 mb-4">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="bg-[#f8f4ff] border-none outline-none text-[#4a3b59] w-full px-4 py-2 rounded-full placeholder-[#a68cb8]/50 font-hand text-lg focus:ring-2 focus:ring-[#b597d6]"
                        placeholder="Add a new task..."
                    />
                    <button type="submit" className="bg-[#b597d6] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-sm hover:bg-[#9d7ad2] transition-colors">
                        +
                    </button>
                </form>

                <ul className="space-y-2">
                    {todos.map((todo) => (
                        <li key={todo.id} className="flex items-center gap-3 group border-b border-[#f0e6fa] pb-2 last:border-0">
                            <button
                                onClick={() => toggleTodo(todo.id)}
                                className={`w-6 h-6 rounded-full border-2 border-[#b597d6] flex items-center justify-center transition-colors ${todo.completed ? "bg-[#b597d6]" : "bg-white"
                                    }`}
                            >
                                {todo.completed && <span className="text-white text-xs">✓</span>}
                            </button>
                            <span
                                className={`flex-1 font-hand text-lg ${todo.completed ? "text-[#a68cb8] line-through decoration-[#b597d6]" : "text-[#4a3b59]"
                                    }`}
                            >
                                {todo.text}
                            </span>
                            <button
                                onClick={() => deleteTodo(todo.id)}
                                className="text-[#a68cb8] opacity-0 group-hover:opacity-100 hover:text-[#4a3b59] transition-opacity font-bold"
                            >
                                ✕
                            </button>
                        </li>
                    ))}
                    {todos.length === 0 && (
                        <li className="text-[#a68cb8] text-center font-hand text-lg py-4">
                            All clear! Time to relax? 🍇
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
};

export default TodoList;
