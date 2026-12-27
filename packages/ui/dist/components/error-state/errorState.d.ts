import { default as React } from 'react';
export type ErrorStateProps = {
    message: string;
    /** Shows a retry button when given. */
    onRetry?: () => void;
    retryLabel?: string;
    className?: string;
};
declare function ErrorState({ message, onRetry, retryLabel, className }: ErrorStateProps): React.JSX.Element;
export default ErrorState;
