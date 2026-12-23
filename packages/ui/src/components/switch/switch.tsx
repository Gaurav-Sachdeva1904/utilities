import React from 'react';
import classNames from 'classnames';
import { Switch as RadixSwitch } from 'radix-ui';
import { Size } from '@interface/index';

import '@components/switch/switch.scss';

export type SwitchProps = {
    id?: string;
    name?: string;
    className?: string;
    label?: React.ReactNode;
    ariaLabel?: string;
    size?: Size;
    value?: boolean;
    defaultValue?: boolean;
    disabled?: boolean;
    onChange?: (value: boolean) => void;
};

function Switch({
    id,
    name,
    label,
    ariaLabel,
    className,
    size = 'M',
    value,
    defaultValue,
    disabled,
    onChange,
}: SwitchProps) {
    const generatedId = React.useId();
    const switchId = id ?? generatedId;

    return (
        <div
            className={classNames('ui-switch', `ui-switch-size--${size}`, className, {
                'ui-switch-disabled': disabled,
            })}>
            <RadixSwitch.Root
                id={switchId}
                className="ui-switch-root"
                name={name}
                aria-label={ariaLabel}
                checked={value}
                defaultChecked={defaultValue}
                disabled={disabled}
                onCheckedChange={onChange}>
                <RadixSwitch.Thumb className="ui-switch-thumb" />
            </RadixSwitch.Root>
            {label ? (
                <label className="ui-switch-label" htmlFor={switchId}>
                    {label}
                </label>
            ) : null}
        </div>
    );
}

export default Switch;
