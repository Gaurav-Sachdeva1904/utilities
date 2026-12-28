import React, { useState } from 'react';
import classNames from 'classnames';
import Button from '@components/button';
import Icon, { IconName } from '@components/icon';

import '@components/side-nav/sideNav.scss';

export type SideNavItem = {
    key: string;
    label: string;
    icon: IconName;
    /** Renders a link; without it the item is a button that reports to onSelect. */
    href?: string;
};

export type SideNavProps = {
    title: string;
    items: SideNavItem[];
    activeKey?: string;
    onSelect?: (key: string) => void;
    /** Adds a button that narrows the panel to its icons. */
    collapsible?: boolean;
    className?: string;
};

function SideNav({ title, items, activeKey, onSelect, collapsible, className }: SideNavProps) {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <nav
            className={classNames('ui-side-nav', { 'ui-side-nav-collapsed': collapsed }, className)}
            aria-label={title}>
            <p className="ui-side-nav-title">{title}</p>
            {items.map(({ key, label, icon, href }) => {
                const active = key === activeKey;
                const shared = {
                    className: classNames('ui-side-nav-item', { active }),
                    'aria-current': active ? ('page' as const) : undefined,
                    // The label is hidden when collapsed, so the name has to come from here.
                    'aria-label': label,
                    title: collapsed ? label : undefined,
                    onClick: () => onSelect?.(key),
                };
                const content = (
                    <>
                        <Icon name={icon} size="M" />
                        <span className="ui-side-nav-label">{label}</span>
                    </>
                );

                return href ? (
                    <a key={key} href={href} {...shared}>
                        {content}
                    </a>
                ) : (
                    <button key={key} type="button" {...shared}>
                        {content}
                    </button>
                );
            })}
            {collapsible && (
                <Button
                    className="ui-side-nav-toggle"
                    icon={collapsed ? 'chevronsRight' : 'chevronsLeft'}
                    ariaLabel={collapsed ? `Expand ${title} menu` : `Collapse ${title} menu`}
                    aria-expanded={!collapsed}
                    onClick={() => setCollapsed(value => !value)}
                    iconOnly
                    quite
                />
            )}
        </nav>
    );
}

export default SideNav;
