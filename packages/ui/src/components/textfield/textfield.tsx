import React from 'react';
import classNames from 'classnames';

import '@components/textfield/textfield.scss';

type TextFieldType = 'text' | 'email' | 'password' | 'number';

export type TextFieldProps = {
    id?: string;
    name?: string;
    label?: React.ReactNode;
    ariaLabel?: string;
    placeholder?: string;
    autoComplete?: string;
    type?: TextFieldType;
    defaultValue?: string;
    value?: string;
    isRequired?: boolean;
    errorMessage?: string;
    className?: string;
    disabled?: boolean;
    ref?: React.Ref<HTMLInputElement>;
    onChange?: (value: string) => void;
    onBlur?: (value: string) => void;
};

function TextField({
    id,
    name,
    label,
    ariaLabel,
    placeholder,
    autoComplete,
    type = 'text',
    className,
    value,
    defaultValue,
    isRequired,
    errorMessage,
    disabled,
    ref,
    onChange,
    onBlur,
}: TextFieldProps) {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;
    const [isMissing, setIsMissing] = React.useState(false);
    const error = errorMessage || (isMissing ? 'Required field is empty' : undefined);

    return (
        <div className={classNames('textfield-container', className, { disabled })}>
            {label && (
                <label className="textfield-label" htmlFor={inputId}>
                    {label}
                    {isRequired && (
                        <span className="required-astrik" aria-hidden>
                            *
                        </span>
                    )}
                </label>
            )}
            <input
                ref={ref}
                id={inputId}
                className="input"
                name={name}
                type={type}
                placeholder={placeholder}
                autoComplete={autoComplete}
                disabled={disabled}
                aria-label={ariaLabel}
                aria-required={isRequired || undefined}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                defaultValue={defaultValue}
                value={value}
                onBlur={event => {
                    const nextValue = event.target.value;
                    setIsMissing(Boolean(isRequired) && !nextValue);
                    onBlur?.(nextValue);
                }}
                onChange={event => {
                    const nextValue = event.target.value;
                    if (nextValue) {
                        setIsMissing(false);
                    }
                    onChange?.(nextValue);
                }}
            />
            {error && (
                <span className="error" id={errorId} role="alert">
                    {error}
                </span>
            )}
        </div>
    );
}

export default TextField;
