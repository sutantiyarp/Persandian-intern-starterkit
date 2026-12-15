import { CheckCircle2 } from 'lucide-react';
import React from 'react';

interface NotificationToastProps {
    message: string | null;
    onClose: () => void;
}

export const NotificationToast: React.FC<NotificationToastProps> = ({ message, onClose }) => {
    if (!message) return null;

    return (
        <div className="animate-in fade-in slide-in-from-bottom-5 fixed right-6 bottom-6 z-50 flex items-center gap-2.5 rounded-xl border border-cyan-400 bg-slate-900/95 px-4 py-3 text-white shadow-2xl backdrop-blur-md duration-300">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
            <span className="text-xs font-medium">{message}</span>
            <button onClick={onClose} className="ml-2 cursor-pointer text-xs text-slate-400 hover:text-white">
                ✕
            </button>
        </div>
    );
};
