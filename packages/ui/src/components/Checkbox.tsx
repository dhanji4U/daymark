import { Check, Minus } from 'lucide-react';
import React from 'react';
import { Checkbox as AriaCheckbox, CheckboxProps as AriaCheckboxProps, composeRenderProps } from 'react-aria-components';
import { tv } from 'tailwind-variants';
import { focusRing } from '../lib/utils';

const checkboxStyles = tv({
    base: 'flex gap-2 items-center group font-body text-sm transition relative [-webkit-tap-highlight-color:transparent]',
    variants: {
        isDisabled: {
            false: 'text-foreground',
            true: 'text-foreground-subtle forced-colors:text-[GrayText]'
        }
    }
});

const boxStyles = tv({
    extend: focusRing,
    base: 'w-4.5 h-4.5 box-border shrink-0 rounded-sm flex items-center justify-center border transition',
    variants: {
        isSelected: {
            false: 'bg-surface border-border-muted group-hover:border-foreground-subtle group-pressed:border-foreground-muted',
            true: 'bg-brand-500 border-brand-500 group-pressed:bg-brand-600 group-pressed:border-brand-600 forced-colors:bg-[Highlight]!'
        },
        isInvalid: {
            true: 'border-error-500 bg-error-500 forced-colors:border-[Mark]!'
        },
        isDisabled: {
            true: 'border-border bg-surface-raised forced-colors:border-[GrayText]!'
        }
    }
});

const iconStyles = 'w-3.5 h-3.5 text-white group-disabled:text-foreground-subtle forced-colors:text-[HighlightText]';

export interface CheckboxProps extends AriaCheckboxProps {
    label?: string;
}

export function Checkbox(props: CheckboxProps) {
    return (
        <AriaCheckbox {...props} className={composeRenderProps(props.className, (className, renderProps) => checkboxStyles({ ...renderProps, className }))}>
            {composeRenderProps(props.children, (children, { isSelected, isIndeterminate, ...renderProps }) => (
                <>
                    <div className={boxStyles({ isSelected: isSelected || isIndeterminate, ...renderProps })}>
                        {isIndeterminate
                            ? <Minus aria-hidden className={iconStyles} />
                            : isSelected
                                ? <Check aria-hidden className={iconStyles} />
                                : null
                        }
                    </div>
                    {children}
                </>
            ))}
        </AriaCheckbox>
    );
}
