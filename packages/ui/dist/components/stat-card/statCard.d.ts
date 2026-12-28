import { default as React, ReactNode } from 'react';
export type StatTone = 'accent' | 'success' | 'danger' | 'info' | 'highlight';
export type StatCardProps = {
    label: ReactNode;
    value: ReactNode;
    tone?: StatTone;
    /** Detail under the value. */
    children?: ReactNode;
    className?: string;
};
declare function StatCard({ label, value, tone, children, className }: StatCardProps): React.JSX.Element;
export default StatCard;
