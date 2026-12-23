import React from 'react';
import classNames from 'classnames';
import { Tooltip as RadixTooltip } from 'radix-ui';
import { useThemedPortal } from '@hooks/container';
import { Align, Side } from '@interface/index';

import '@components/tooltip/tooltip.scss';

export type TooltipProps = Omit<React.HTMLAttributes<HTMLElement>, 'content' | 'children'> & {
    content: React.ReactNode;
    children: React.ReactElement;
    side?: Side;
    align?: Align;
    delay?: number;
    open?: boolean;
    defaultOpen?: boolean;
    ref?: React.Ref<HTMLButtonElement>;
    onOpenChange?: (open: boolean) => void;
};

function Tooltip({
    content,
    children,
    side = 'top',
    align = 'center',
    delay = 300,
    open,
    defaultOpen,
    className,
    onOpenChange,
    ...triggerProps
}: TooltipProps) {
    const container = useThemedPortal();

    return (
        <RadixTooltip.Provider delayDuration={delay}>
            <RadixTooltip.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
                <RadixTooltip.Trigger asChild {...triggerProps}>
                    {children}
                </RadixTooltip.Trigger>
                <RadixTooltip.Portal container={container}>
                    <RadixTooltip.Content
                        className={classNames('ui-tooltip', 'ui-floating', className)}
                        side={side}
                        align={align}
                        sideOffset={6}
                        collisionPadding={8}>
                        {content}
                        <RadixTooltip.Arrow className="ui-tooltip-arrow" />
                    </RadixTooltip.Content>
                </RadixTooltip.Portal>
            </RadixTooltip.Root>
        </RadixTooltip.Provider>
    );
}

export default Tooltip;
