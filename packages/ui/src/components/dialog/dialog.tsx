import React from 'react';
import { Dialog as RadixDialog } from 'radix-ui';
import Icon from '@components/icon';
import Button from '@components/button';
import { useDialogContext } from '@components/dialog/dialogContext';
import { ButtonProps } from '@components/button/button';

type Props<T> = {
    title: string;
    description?: string;
    content: React.ReactNode;
    showDismiss?: boolean;
    stopDimissOnCta?: boolean;
    ctaList: Array<ButtonProps & { actionId: T }>;
    onAction?: (actionId: T) => void;
};

function Dialog({
    title,
    description,
    content,
    ctaList,
    onAction,
    showDismiss,
    stopDimissOnCta,
}: Props<string | unknown>) {
    const { closeDialog } = useDialogContext();
    const { Title, Description, Close } = RadixDialog;
    const [primaryCta, secondaryCta] = ctaList ?? [];

    const handleAction = (actionId: unknown) => {
        onAction?.(actionId);
        if (!stopDimissOnCta) {
            closeDialog();
        }
    };

    const renderCta = (
        { actionId, onClick, ...buttonProps }: ButtonProps & { actionId: unknown },
        overrides?: ButtonProps,
    ) => (
        <Button
            {...buttonProps}
            {...overrides}
            onClick={event => {
                onClick?.(event);
                handleAction(actionId);
            }}
        />
    );
    return (
        <>
            <Title asChild>
                <h2 className="dialog-heading">{title}</h2>
            </Title>
            <Description asChild>
                <p className="dialog-description">{description}</p>
            </Description>
            {content}
            <div className="dialog-footer">
                {primaryCta && renderCta(primaryCta)}
                {secondaryCta && renderCta(secondaryCta, { variant: 'primary', outline: true })}
            </div>
            {showDismiss && (
                <Close asChild>
                    <Button
                        variant="primary"
                        className="close-btn"
                        ariaLabel="Close"
                        onClick={() => closeDialog()}
                        quite>
                        <Icon name="x" size={15} />
                    </Button>
                </Close>
            )}
        </>
    );
}

export default Dialog;
