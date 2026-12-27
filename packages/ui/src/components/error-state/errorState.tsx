import React from 'react';
import classNames from 'classnames';
import Button from '@components/button';

import '@components/error-state/errorState.scss';

export type ErrorStateProps = {
    message: string;
    /** Shows a retry button when given. */
    onRetry?: () => void;
    retryLabel?: string;
    className?: string;
};

function ErrorState({ message, onRetry, retryLabel = 'Try again', className }: ErrorStateProps) {
    return (
        <div role="alert" className={classNames('ui-error-state', className)}>
            <span>{message}</span>
            {onRetry && (
                <Button outline size="S" onClick={onRetry}>
                    {retryLabel}
                </Button>
            )}
        </div>
    );
}

export default ErrorState;
