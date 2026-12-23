import React from 'react';
import { StatusVariant } from '@interface/index';

export type ToastOptions = {
    title: React.ReactNode;
    description?: React.ReactNode;
    variant?: StatusVariant;
    /** Milliseconds before the toast closes itself. */
    duration?: number;
    action?: { label: string; altText?: string; onClick: () => void };
};

export type ToastApi = {
    toast: (options: ToastOptions) => string;
    dismiss: (id: string) => void;
};

export const ToastContext = React.createContext<ToastApi | null>(null);

export function useToast(): ToastApi {
    const context = React.useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used inside <UIProvider> or <ToastProvider>');
    }
    return context;
}
