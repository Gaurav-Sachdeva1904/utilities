import React from 'react';
import classNames from 'classnames';
import { Progress as RadixProgress } from 'radix-ui';
import { Size, StatusVariant } from '@interface/index';

import '@components/progress/progress.scss';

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

function Progress({
    value,
    max = 100,
    label,
    ariaLabel,
    showValue,
    size = 'M',
    variant = 'info',
    className,
}: ProgressProps) {
    // Nothing to count towards (a max of 0 or less) reads as 0%, not NaN%.
    const total = max > 0 ? max : 100;
    const limit = max > 0 ? max : 0;
    const clamped = value === undefined ? null : Math.min(Math.max(value, 0), limit);
    const percent = clamped === null ? null : Math.round((clamped / total) * 100);

    return (
        <div
            className={classNames(
                'ui-progress',
                `ui-progress-size--${size}`,
                `ui-progress--${variant}`,
                className,
            )}>
            {(label || showValue) && (
                <div className="ui-progress-header">
                    <span>{label}</span>
                    {showValue && percent !== null && <span>{percent}%</span>}
                </div>
            )}
            <RadixProgress.Root
                className="ui-progress-root"
                value={clamped}
                max={total}
                aria-label={ariaLabel ?? label ?? 'Progress'}>
                <RadixProgress.Indicator
                    className="ui-progress-indicator"
                    style={percent === null ? undefined : { width: `${percent}%` }}
                />
            </RadixProgress.Root>
        </div>
    );
}

export default Progress;
