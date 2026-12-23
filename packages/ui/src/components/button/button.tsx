import React, { ReactNode } from 'react';
import classNames from 'classnames';
import Icon, { IconName } from '@components/icon';
import Loader from '@components/loader';
import { getSmallerSize } from '@components/util/size';
import { Size } from '@interface/index';
import { ButtonVariant } from '@interface/button';

import '@components/button/button.scss';

type Props = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'onClick'> & {
    children?: ReactNode;
    label?: string;
    ariaLabel?: string;
    variant?: ButtonVariant;
    outline?: boolean;
    size?: Size;
    quite?: boolean;
    icon?: IconName;
    iconOnly?: boolean;
    loading?: boolean;
    iconColor?: string;
    ref?: React.Ref<HTMLButtonElement>;
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
};

export type ButtonProps = Props;

const ICON_COLORS: Record<ButtonVariant | 'quite', string> = {
    primary: 'var(--gray-50)',
    secondary: 'var(--gray-200)',
    negative: 'var(--on-accent-danger)',
    accent: 'var(--on-accent-primary)',
    link: 'var(--blue-700)',
    quite: 'var(--gray-800)',
};

function Button({
    size = 'S',
    variant = 'primary',
    className,
    label,
    ariaLabel,
    quite,
    outline,
    icon,
    iconOnly,
    iconColor,
    loading,
    disabled,
    children,
    ...buttonProps
}: Props) {
    const content = loading ? (
        <Loader size={getSmallerSize(size)} />
    ) : (
        <>
            {icon && (
                <Icon
                    className="btn-icon"
                    name={icon}
                    strokeWidth={1.5}
                    size={size}
                    color={iconColor || ICON_COLORS[quite ? 'quite' : variant]}
                />
            )}
            {(!iconOnly && children) || label}
        </>
    );

    return (
        <button
            aria-label={ariaLabel}
            aria-busy={loading || undefined}
            disabled={disabled || loading}
            className={classNames(
                'btn-container',
                `btn-container-size--${size}`,
                variant,
                { quite, outline, 'icon-only': iconOnly },
                className,
            )}
            {...buttonProps}>
            {content}
        </button>
    );
}

export default Button;
