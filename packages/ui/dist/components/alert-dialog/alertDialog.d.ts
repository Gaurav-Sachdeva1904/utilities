import { default as React } from 'react';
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
declare function AlertDialog({ title, description, trigger, confirmLabel, cancelLabel, destructive, open, defaultOpen, className, onOpenChange, onConfirm, onCancel, }: AlertDialogProps): React.JSX.Element;
export default AlertDialog;
