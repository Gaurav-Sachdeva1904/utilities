import { default as React } from 'react';
export type ToastProviderProps = {
    children: React.ReactNode;
    duration?: number;
};
declare function ToastProvider({ children, duration }: ToastProviderProps): React.JSX.Element;
export default ToastProvider;
