/*import React, { useState, createContext, useContext, useCallback } from 'react';
import { XCircle, CheckCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);
    const removeToast = useCallback((id) => setToasts(prev => prev.filter(t => t.id !== id)), []);
    const addToast = useCallback((message, type = 'info') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => removeToast(id), 5000);
    }, [removeToast]);

    return (
        <ToastContext.Provider value={{ addToast, removeToast }}>
            {children}
            <div className="fixed top-5 right-5 z-50 w-full max-w-xs">
                {toasts.map(toast => (
                    <Toast key={toast.id} {...toast} onDismiss={() => removeToast(toast.id)} />
                ))}
            </div>
        </ToastContext.Provider>
    );
};

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) throw new Error('useToast must be used within a ToastProvider');
    return context;
};

const Toast = ({ message, type, onDismiss }) => {
    const typeClasses = {
        success: "text-green-800 bg-green-100",
        error: "text-red-800 bg-red-100",
        info: "text-blue-800 bg-blue-100",
    };
    const Icon = { success: CheckCircle, error: XCircle, info: Info }[type];
    return (
        <div className={`flex items-center p-4 mb-4 text-sm rounded-lg shadow-lg ${typeClasses[type]}`} role="alert">
            <Icon className="w-5 h-5 mr-3" />
            <span className="font-medium">{message}</span>
            <button onClick={onDismiss} className="ml-auto -mx-1.5 -my-1.5 p-1.5 rounded-lg focus:ring-2 inline-flex h-8 w-8"><X className="w-5 h-5" /></button>
        </div>
    );
};

*/