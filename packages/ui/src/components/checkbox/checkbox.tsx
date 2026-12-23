import React from 'react';
import classNames from 'classnames';
import { Checkbox as RadixCheckbox } from 'radix-ui';
import Icon from '@components/icon';
import { Size } from '@interface/index';

import '@components/checkbox/checkbox.scss';

export type CheckedState = boolean | 'indeterminate';

export type CheckboxProps = {
    id?: string;
    name?: string;
    label?: React.ReactNode;
    ariaLabel?: string;
    className?: string;
    value?: CheckedState;
    defaultValue?: CheckedState;
    disabled?: boolean;
    required?: boolean;
    size?: Size;
    onChange?: (value: boolean) => void;
};

const ICON_SIZES: Record<Size, number> = {
    XS: 10,
    S: 12,
    M: 14,
    L: 18,
    XL: 22,
};

function Checkbox({
    id,
    name,
    label,
    ariaLabel,
    className,
    value,
    defaultValue,
    disabled,
    required,
    size = 'M',
    onChange,
}: CheckboxProps) {
    const generatedId = React.useId();
    const checkboxId = id ?? generatedId;

    return (
        <div
            className={classNames('ui-checkbox', `ui-checkbox-size--${size}`, className, {
                'ui-checkbox-disabled': disabled,
            })}>
            <RadixCheckbox.Root
                id={checkboxId}
                className="ui-checkbox-root"
                name={name}
                aria-label={ariaLabel}
                checked={value}
                defaultChecked={defaultValue}
                disabled={disabled}
                required={required}
                onCheckedChange={checked => onChange?.(checked === true)}>
                <RadixCheckbox.Indicator className="ui-checkbox-indicator">
                    <Icon
                        className="ui-checkbox-icon ui-checkbox-icon--checked"
                        size={ICON_SIZES[size]}
                        strokeWidth={4}
                        name="check"
                        color="var(--on-accent-primary)"
                    />
                    <Icon
                        className="ui-checkbox-icon ui-checkbox-icon--indeterminate"
                        size={ICON_SIZES[size]}
                        strokeWidth={4}
                        name="minus"
                        color="var(--on-accent-primary)"
                    />
                </RadixCheckbox.Indicator>
            </RadixCheckbox.Root>
            {label ? (
                <label className="ui-checkbox-label" htmlFor={checkboxId}>
                    {label}
                </label>
            ) : null}
        </div>
    );
}

export default Checkbox;
