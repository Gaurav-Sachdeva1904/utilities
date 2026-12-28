import React from 'react';
import classNames from 'classnames';
import Icon, { IconName } from '@components/icon';

import '@components/icon-badge/iconBadge.scss';

export type IconBadgeProps = {
    icon: IconName;
    tone?: 'accent' | 'success' | 'danger';
    className?: string;
};

/** A decorative icon in a tinted square. Say what it means in the text beside it. */
function IconBadge({ icon, tone = 'accent', className }: IconBadgeProps) {
    return (
        <span
            className={classNames('ui-icon-badge', `ui-icon-badge--${tone}`, className)}
            aria-hidden="true">
            <Icon name={icon} />
        </span>
    );
}

export default IconBadge;
