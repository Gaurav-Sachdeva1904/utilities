import React, { ComponentProps, ReactNode } from 'react';
import classNames from 'classnames';

import '@components/row-list/rowList.scss';

export type RowListProps = ComponentProps<'ul'> & {
    /** Drops the card around the list, for a list already inside a panel. */
    plain?: boolean;
};

/** A card list, for records whose columns do not need comparing. Use Table when they do. */
export function RowList({ plain, className, children, ...props }: RowListProps) {
    return (
        <ul
            className={classNames('ui-row-list', { 'ui-row-list-plain': plain }, className)}
            {...props}>
            {children}
        </ul>
    );
}

export type RowListItemProps = Omit<ComponentProps<'li'>, 'title'> & {
    /** Before the text: a checkbox, a badge or both. */
    leading?: ReactNode;
    title: ReactNode;
    description?: ReactNode;
    /** Strikes the row through, for a record that no longer counts. */
    struck?: boolean;
};

/** Children are placed after the text: tags, figures and actions. */
export function RowListItem({
    leading,
    title,
    description,
    struck,
    className,
    children,
    ...props
}: RowListItemProps) {
    return (
        <li className={classNames('ui-row', { 'ui-row-struck': struck }, className)} {...props}>
            {leading}
            <div className="ui-row-main">
                <strong>{title}</strong>
                {description && <span>{description}</span>}
            </div>
            {children}
        </li>
    );
}
