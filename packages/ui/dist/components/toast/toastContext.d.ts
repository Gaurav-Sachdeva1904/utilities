import { default as React } from 'react';
import { StatusVariant } from '../../interface/index';
export type ToastOptions = {
    title: React.ReactNode;
    description?: React.ReactNode;
    variant?: StatusVariant;
    /** Milliseconds before the toast closes itself. */
    duration?: number;
    action?: {
        label: string;
        altText?: string;
        onClick: () => void;
    };
};
export type ToastApi = {
    toast: (options: ToastOptions) => string;
    dismiss: (id: string) => void;
};
export declare const ToastContext: React.Context<ToastApi | null>;
export declare function useToast(): ToastApi;
