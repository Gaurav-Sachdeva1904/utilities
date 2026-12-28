import { default as React } from 'react';
import { IconName } from '../icon';
export type IconBadgeProps = {
    icon: IconName;
    tone?: 'accent' | 'success' | 'danger';
    className?: string;
};
/** A decorative icon in a tinted square. Say what it means in the text beside it. */
declare function IconBadge({ icon, tone, className }: IconBadgeProps): React.JSX.Element;
export default IconBadge;
