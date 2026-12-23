import React from 'react';
import classNames from 'classnames';
import { Popover as RadixPopover } from 'radix-ui';
import { useThemedPortal } from '@hooks/container';
import { Align, Side } from '@interface/index';

export type PopoverContentProps = {
    children: React.ReactNode;
    className?: string;
    side?: Side;
    align?: Align;
    sideOffset?: number;
    alignOffset?: number;
    collisionPadding?: number | Partial<Record<Side, number>>;
    ariaLabel?: string;
    onOpenAutoFocus?: (event: Event) => void;
    onCloseAutoFocus?: (event: Event) => void;
};

export function PopoverContent({
    children,
    className,
    side = 'bottom',
    align = 'start',
    sideOffset = 4,
    alignOffset = 4,
    collisionPadding = 12,
    ariaLabel,
    onOpenAutoFocus,
    onCloseAutoFocus,
}: PopoverContentProps) {
    const container = useThemedPortal();
    const childClass = React.isValidElement<{ className?: string }>(children)
        ? children.props.className
        : undefined;

    return (
        <RadixPopover.Portal container={container}>
            <RadixPopover.Content
                className={className ?? classNames('popover-content', childClass)}
                side={side}
                align={align}
                sideOffset={sideOffset}
                alignOffset={alignOffset}
                collisionPadding={collisionPadding}
                aria-label={ariaLabel}
                onOpenAutoFocus={onOpenAutoFocus}
                onCloseAutoFocus={onCloseAutoFocus}>
                {children}
            </RadixPopover.Content>
        </RadixPopover.Portal>
    );
}
