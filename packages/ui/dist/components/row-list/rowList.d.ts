import { default as React, ComponentProps, ReactNode } from 'react';
export type RowListProps = ComponentProps<'ul'> & {
    /** Drops the card around the list, for a list already inside a panel. */
    plain?: boolean;
};
/** A card list, for records whose columns do not need comparing. Use Table when they do. */
export declare function RowList({ plain, className, children, ...props }: RowListProps): React.JSX.Element;
export type RowListItemProps = Omit<ComponentProps<'li'>, 'title'> & {
    /** Before the text: a checkbox, a badge or both. */
    leading?: ReactNode;
    title: ReactNode;
    description?: ReactNode;
    /** Strikes the row through, for a record that no longer counts. */
    struck?: boolean;
};
/** Children are placed after the text: tags, figures and actions. */
export declare function RowListItem({ leading, title, description, struck, className, children, ...props }: RowListItemProps): React.JSX.Element;
