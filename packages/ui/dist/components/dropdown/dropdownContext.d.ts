import { default as React } from 'react';
type DropdownContextType = {
    onSelect?: (value: string) => void;
    suppressInitialHighlight: boolean;
    releaseInitialHighlight: () => void;
};
export declare const DropdownContext: React.Context<DropdownContextType | null>;
export declare function useDropdownContext(): DropdownContextType;
export {};
