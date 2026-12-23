import React from 'react';
import classNames from 'classnames';
import { Slider as RadixSlider } from 'radix-ui';
import { Orientation, Size } from '@interface/index';

import '@components/slider/slider.scss';

export type SliderProps = {
    value?: number[];
    defaultValue?: number[];
    min?: number;
    max?: number;
    step?: number;
    label?: string;
    thumbLabels?: string[];
    showValue?: boolean;
    formatValue?: (value: number) => string;
    size?: Size;
    orientation?: Orientation;
    disabled?: boolean;
    name?: string;
    className?: string;
    onChange?: (value: number[]) => void;
    onChangeEnd?: (value: number[]) => void;
};

function Slider({
    value,
    defaultValue,
    min = 0,
    max = 100,
    step = 1,
    label,
    thumbLabels,
    showValue,
    formatValue = String,
    size = 'M',
    orientation = 'horizontal',
    disabled,
    name,
    className,
    onChange,
    onChangeEnd,
}: SliderProps) {
    const [internalValue, setInternalValue] = React.useState(defaultValue ?? [min]);
    const values = value ?? internalValue;

    return (
        <div
            className={classNames('ui-slider', `ui-slider-size--${size}`, className, {
                'ui-slider-disabled': disabled,
                'ui-slider-vertical': orientation === 'vertical',
            })}>
            {(label || showValue) && (
                <div className="ui-slider-header">
                    <span>{label}</span>
                    {showValue && <span>{values.map(formatValue).join(' – ')}</span>}
                </div>
            )}
            <RadixSlider.Root
                className="ui-slider-root"
                value={values}
                min={min}
                max={max}
                step={step}
                orientation={orientation}
                disabled={disabled}
                name={name}
                onValueChange={nextValue => {
                    setInternalValue(nextValue);
                    onChange?.(nextValue);
                }}
                onValueCommit={onChangeEnd}>
                <RadixSlider.Track className="ui-slider-track">
                    <RadixSlider.Range className="ui-slider-range" />
                </RadixSlider.Track>
                {values.map((_, index) => (
                    <RadixSlider.Thumb
                        key={index}
                        className="ui-slider-thumb"
                        aria-label={thumbLabels?.[index] ?? label ?? 'Value'}
                    />
                ))}
            </RadixSlider.Root>
        </div>
    );
}

export default Slider;
