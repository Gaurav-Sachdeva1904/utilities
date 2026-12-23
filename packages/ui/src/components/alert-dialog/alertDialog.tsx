import React from 'react';
import classNames from 'classnames';
import { AlertDialog as RadixAlertDialog } from 'radix-ui';
import Button from '@components/button';
import { useThemedPortal } from '@hooks/container';

import '@components/alert-dialog/alertDialog.scss';

export type AlertDialogProps = {
    title: React.ReactNode;
    description: React.ReactNode;
    trigger?: React.ReactElement;
    confirmLabel?: string;
    cancelLabel?: string;
    destructive?: boolean;
    open?: boolean;
    defaultOpen?: boolean;
    className?: string;
    onOpenChange?: (open: boolean) => void;
    onConfirm?: () => void;
    onCancel?: () => void;
};

function AlertDialog({
    title,
    description,
    trigger,
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    destructive,
    open,
    defaultOpen,
    className,
    onOpenChange,
    onConfirm,
    onCancel,
}: AlertDialogProps) {
    const container = useThemedPortal();

    return (
        <RadixAlertDialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
            {trigger && <RadixAlertDialog.Trigger asChild>{trigger}</RadixAlertDialog.Trigger>}
            <RadixAlertDialog.Portal container={container}>
                <RadixAlertDialog.Overlay className="ui-alert-dialog-overlay" />
                <RadixAlertDialog.Content className={classNames('ui-alert-dialog', className)}>
                    <RadixAlertDialog.Title className="ui-alert-dialog-title">
                        {title}
                    </RadixAlertDialog.Title>
                    <RadixAlertDialog.Description className="ui-alert-dialog-description">
                        {description}
                    </RadixAlertDialog.Description>
                    <div className="ui-alert-dialog-footer">
                        <RadixAlertDialog.Cancel asChild>
                            <Button outline label={cancelLabel} onClick={onCancel} />
                        </RadixAlertDialog.Cancel>
                        <RadixAlertDialog.Action asChild>
                            <Button
                                variant={destructive ? 'negative' : 'accent'}
                                label={confirmLabel}
                                onClick={onConfirm}
                            />
                        </RadixAlertDialog.Action>
                    </div>
                </RadixAlertDialog.Content>
            </RadixAlertDialog.Portal>
        </RadixAlertDialog.Root>
    );
}

export default AlertDialog;
