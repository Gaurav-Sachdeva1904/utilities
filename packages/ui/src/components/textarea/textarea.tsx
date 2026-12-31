import React from 'react';
import classNames from 'classnames';

import '@components/textarea/textarea.scss';

export type TextAreaProps = {
    id?: string;
    name?: string;
    label?: React.ReactNode;
    ariaLabel?: string;
    placeholder?: string;
    value?: string;
    defaultValue?: string;
    rows?: number;
    maxLength?: number;
    errorMessage?: string;
    className?: string;
    disabled?: boolean;
    ref?: React.Ref<HTMLTextAreaElement>;
    onChange?: (value: string) => void;
    onBlur?: (value: string) => void;
};

function TextArea({
    id,
    name,
    label,
    ariaLabel,
    placeholder,
    value,
    defaultValue,
    rows = 4,
    maxLength,
    errorMessage,
    className,
    disabled,
    ref,
    onChange,
    onBlur,
}: TextAreaProps) {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;

    return (
        <div className={classNames('textarea-container', className, { disabled })}>
            {label && (
                <label className="textarea-label" htmlFor={inputId}>
                    {label}
                </label>
            )}
            <textarea
                ref={ref}
                id={inputId}
                className="textarea"
                name={name}
                rows={rows}
                maxLength={maxLength}
                placeholder={placeholder}
                disabled={disabled}
                aria-label={ariaLabel}
                aria-invalid={errorMessage ? true : undefined}
                aria-describedby={errorMessage ? errorId : undefined}
                value={value}
                defaultValue={defaultValue}
                onChange={event => onChange?.(event.target.value)}
                onBlur={event => onBlur?.(event.target.value)}
            />
            {errorMessage && (
                <span className="error" id={errorId} role="alert">
                    {errorMessage}
                </span>
            )}
        </div>
    );
}

export default TextArea;
