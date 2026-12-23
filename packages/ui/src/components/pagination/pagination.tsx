import React from 'react';
import Button from '@components/button';

import '@components/pagination/pagination.scss';

export type PaginationProps = {
    className?: string;
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

function Pagination({ className, currentPage, totalPages, onPageChange }: PaginationProps) {
    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            onPageChange(page);
        }
    };

    return (
        <nav className={`pagination ${className || ''}`} aria-label="Pagination">
            {currentPage === 1 ? null : (
                <Button
                    icon="chevronLeft"
                    ariaLabel="Previous page"
                    quite
                    onClick={() => handlePageChange(currentPage - 1)}></Button>
            )}
            <span>
                Page {currentPage} of {totalPages}
            </span>
            {currentPage === totalPages ? null : (
                <Button
                    icon="chevronRight"
                    ariaLabel="Next page"
                    quite
                    onClick={() => handlePageChange(currentPage + 1)}></Button>
            )}
        </nav>
    );
}

export default Pagination;
