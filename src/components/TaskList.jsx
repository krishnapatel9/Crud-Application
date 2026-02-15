import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { TaskItem } from './TaskItem';

export function TaskList({ tasks, onToggle, onDelete }) {
    if (tasks.length === 0) {
        return (
            <div className="text-center py-10 text-gray-500">
                <p className="text-lg">No tasks yet.</p>
                <p className="text-sm">Add one above to get started!</p>
            </div>
        );
    }

    return (
        <div className="w-full">
            <AnimatePresence mode='popLayout'>
                {tasks.map((task) => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        onToggle={onToggle}
                        onDelete={onDelete}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
}
