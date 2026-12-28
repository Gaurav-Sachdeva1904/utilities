import React, { ReactNode } from 'react';
import classNames from 'classnames';

import '@components/stat-card/statCard.scss';

export type StatTone = 'accent' | 'success' | 'danger' | 'info' | 'highlight';

export type StatCardProps = {
    label: ReactNode;
    value: ReactNode;
    tone?: StatTone;
    /** Detail under the value. */
    children?: ReactNode;
    className?: string;
};

function StatCard({ label, value, tone = 'accent', children, className }: StatCardProps) {
    return (
        <div className={classNames('ui-stat-card', `ui-stat-card--${tone}`, className)}>
            <span className="ui-stat-card-label">{label}</span>
            <strong className="ui-stat-card-value">{value}</strong>
            {children}
        </div>
    );
}

export default StatCard;
