import React from 'react';
import classNames from 'classnames';
import { Toggle as RadixToggle } from 'radix-ui';
import Icon, { IconName } from '@components/icon';
import { Size } from '@interface/index';

import '@components/toggle/toggle.scss';

export type ToggleProps = {
    pressed?: boolean;
    defaultPressed?: boolean;
    label?: React.ReactNode;
    ariaLabel?: string;
    icon?: IconName;
    size?: Size;
    disabled?: boolean;
    className?: string;
    onChange?: (pressed: boolean) => void;
};

function Toggle({
    pressed,
    defaultPressed,
    label,
    ariaLabel,
    icon,
    size = 'M',
    disabled,
    className,
    onChange,
}: ToggleProps) {
    return (
        <RadixToggle.Root
            className={classNames('ui-toggle', `ui-toggle-size--${size}`, className)}
            pressed={pressed}
            defaultPressed={defaultPressed}
            aria-label={ariaLabel}
            disabled={disabled}
            onPressedChange={onChange}>
            {icon && <Icon name={icon} size={size} color="currentColor" />}
            {label}
        </RadixToggle.Root>
    );
}

export default Toggle;
