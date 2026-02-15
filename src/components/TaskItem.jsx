import React from 'react';
import { Trash2, Check, Circle } from 'lucide-react';
import { Button } from './ui/Button';
import { cn } from '../utils/cn';
import { motion } from 'framer-motion';

export function TaskItem({ task, onToggle, onDelete }) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0 }}
            className={cn(
                "group flex items-center justify-between p-3 mb-2 rounded-lg border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md",
                task.completed && "bg-gray-50 border-gray-100"
            )}
        >
            <div className="flex items-center gap-3 flex-1 overflow-hidden">
                <button
                    onClick={() => onToggle(task.id)}
                    className={cn(
                        "flex-shrink-0 text-gray-400 hover:text-blue-600 transition-colors",
                        task.completed && "text-green-500 hover:text-green-600"
                    )}
                >
                    {task.completed ? <Check size={20} /> : <Circle size={20} />}
                </button>
                <span
                    className={cn(
                        "truncate text-gray-700 transition-all font-medium",
                        task.completed && "text-gray-400 line-through"
                    )}
                >
                    {task.title}
                </span>
            </div>

            <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(task.id)}
                className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-opacity"
                aria-label="Delete task"
            >
                <Trash2 size={18} />
            </Button>
        </motion.div>
    );
}
