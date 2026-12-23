import { default as React } from 'react';
import { Size, StatusVariant } from '../../interface/index';
export type ProgressProps = {
    /** Leave undefined for an indeterminate bar. */
    value?: number;
    max?: number;
    label?: string;
    ariaLabel?: string;
    showValue?: boolean;
    size?: Size;
    variant?: StatusVariant;
    className?: string;
};
declare function Progress({ value, max, label, ariaLabel, showValue, size, variant, className, }: ProgressProps): React.JSX.Element;
export default Progress;
