import { useState, useEffect } from 'react';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { Card } from './components/ui/Card';

function App() {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('tasks');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (title) => {
        const newTask = {
            id: crypto.randomUUID(),
            title,
            completed: false,
            createdAt: Date.now(),
        };
        setTasks([newTask, ...tasks]);
    };

    const toggleTask = (id) => {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };

    const completedCount = tasks.filter(t => t.completed).length;

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl mx-auto">
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl mb-2">
                        Task Master
                    </h1>
                    <p className="text-lg text-gray-600">
                        Simple, interactive, and productive.
                    </p>
                </div>

                <div className="space-y-6">
                    <TaskForm onAddTask={addTask} />

                    <Card className="p-4 bg-white shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4 px-2">
                            <h2 className="text-lg font-semibold text-gray-800">Your Tasks</h2>
                            <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                                {completedCount} / {tasks.length} Completed
                            </span>
                        </div>

                        <TaskList
                            tasks={tasks}
                            onToggle={toggleTask}
                            onDelete={deleteTask}
                        />
                    </Card>
                </div>

                <footer className="mt-12 text-center text-sm text-gray-400">
                    <p>© {new Date().getFullYear()} Task Master. All rights reserved.</p>
                </footer>
            </div>
        </div>
    );
}

export default App;
