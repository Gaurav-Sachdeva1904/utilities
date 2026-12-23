import React from 'react';
import classNames from 'classnames';
import { HoverCard as RadixHoverCard } from 'radix-ui';
import { useThemedPortal } from '@hooks/container';
import { Align, Side } from '@interface/index';

import '@components/hover-card/hoverCard.scss';

export type HoverCardProps = {
    content: React.ReactNode;
    children: React.ReactElement;
    side?: Side;
    align?: Align;
    openDelay?: number;
    closeDelay?: number;
    open?: boolean;
    className?: string;
    onOpenChange?: (open: boolean) => void;
};

function HoverCard({
    content,
    children,
    side = 'bottom',
    align = 'center',
    openDelay = 400,
    closeDelay = 200,
    open,
    className,
    onOpenChange,
}: HoverCardProps) {
    const container = useThemedPortal();

    return (
        <RadixHoverCard.Root
            open={open}
            openDelay={openDelay}
            closeDelay={closeDelay}
            onOpenChange={onOpenChange}>
            <RadixHoverCard.Trigger asChild>{children}</RadixHoverCard.Trigger>
            <RadixHoverCard.Portal container={container}>
                <RadixHoverCard.Content
                    className={classNames('ui-hover-card', 'ui-floating', className)}
                    side={side}
                    align={align}
                    sideOffset={6}
                    collisionPadding={12}>
                    {content}
                </RadixHoverCard.Content>
            </RadixHoverCard.Portal>
        </RadixHoverCard.Root>
    );
}

export default HoverCard;
