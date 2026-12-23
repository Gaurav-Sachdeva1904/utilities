import React from 'react';
import classNames from 'classnames';
import { Toast as RadixToast } from 'radix-ui';
import Button from '@components/button';
import Icon, { IconName } from '@components/icon';
import { ToastApi, ToastContext, ToastOptions } from '@components/toast/toastContext';
import { StatusVariant } from '@interface/index';

import '@components/toast/toast.scss';

export type ToastProviderProps = {
    children: React.ReactNode;
    duration?: number;
};

const ICONS: Record<StatusVariant, IconName> = {
    info: 'info',
    success: 'circleCheck',
    warning: 'warning',
    error: 'circleX',
};

type ToastEntry = ToastOptions & { id: string };

function ToastProvider({ children, duration = 5000 }: ToastProviderProps) {
    const [toasts, setToasts] = React.useState<ToastEntry[]>([]);
    const nextId = React.useRef(0);

    const api = React.useMemo<ToastApi>(
        () => ({
            toast: options => {
                nextId.current += 1;
                const id = `toast-${nextId.current}`;
                setToasts(current => [...current, { ...options, id }]);
                return id;
            },
            dismiss: id => setToasts(current => current.filter(entry => entry.id !== id)),
        }),
        [],
    );

    return (
        <ToastContext.Provider value={api}>
            <RadixToast.Provider duration={duration}>
                {children}
                {toasts.map(({ id, title, description, action, variant = 'info', ...entry }) => (
                    <RadixToast.Root
                        key={id}
                        className={classNames('ui-toast', `ui-toast--${variant}`)}
                        type={variant === 'error' ? 'foreground' : 'background'}
                        duration={entry.duration}
                        onOpenChange={open => {
                            if (!open) api.dismiss(id);
                        }}>
                        <Icon
                            className="ui-toast-icon"
                            name={ICONS[variant]}
                            color="currentColor"
                        />
                        <div className="ui-toast-body">
                            <RadixToast.Title className="ui-toast-title">{title}</RadixToast.Title>
                            {description && (
                                <RadixToast.Description className="ui-toast-description">
                                    {description}
                                </RadixToast.Description>
                            )}
                        </div>
                        {action && (
                            <RadixToast.Action asChild altText={action.altText ?? action.label}>
                                <Button outline label={action.label} onClick={action.onClick} />
                            </RadixToast.Action>
                        )}
                        <RadixToast.Close asChild>
                            <Button quite iconOnly icon="x" size="XS" ariaLabel="Dismiss" />
                        </RadixToast.Close>
                    </RadixToast.Root>
                ))}
                <RadixToast.Viewport className="ui-toast-viewport" />
            </RadixToast.Provider>
        </ToastContext.Provider>
    );
}

export default ToastProvider;
