import { ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react';
import {
    Calendar as AriaCalendar,
    CalendarGridHeader as AriaCalendarGridHeader,
    CalendarProps as AriaCalendarProps,
    CalendarCell,
    CalendarGrid,
    CalendarGridBody,
    CalendarHeaderCell,
    DateValue,
    Heading,
    Text,
    useLocale
} from 'react-aria-components';
import { tv } from 'tailwind-variants';
import { Button } from './Button';
import { composeTailwindRenderProps, focusRing } from '../lib/utils';

const cellStyles = tv({
    extend: focusRing,
    base: 'w-[calc(100cqw/7)] aspect-square text-sm cursor-default rounded-full flex items-center justify-center forced-color-adjust-none [-webkit-tap-highlight-color:transparent]',
    variants: {
        isSelected: {
            false: '',
            true: 'bg-primary invalid:bg-error-500 text-white forced-colors:bg-[Highlight] forced-colors:invalid:bg-[Mark] forced-colors:text-[HighlightText]'
        },
        isDisabled: {
            true: 'text-foreground-muted/30 opacity-50 cursor-not-allowed forced-colors:text-[GrayText]',
            false: ''
        }
    },
    compoundVariants: [
        {
            isSelected: false,
            isDisabled: false,
            class: 'text-foreground hover:bg-surface-raised pressed:bg-surface-raised'
        }
    ]
});

export interface CalendarProps<T extends DateValue> extends Omit<AriaCalendarProps<T>, 'visibleDuration'> {
    errorMessage?: string;
}

export function Calendar<T extends DateValue>(
    { errorMessage, ...props }: CalendarProps<T>
) {
    return (
        <AriaCalendar {...props} className={composeTailwindRenderProps(props.className, 'flex flex-col font-body w-[calc(9*var(--spacing)*7)] max-w-full @container')}>
            <CalendarHeader />
            <CalendarGrid className="border-spacing-0">
                <CalendarGridHeader />
                <CalendarGridBody>
                    {(date) => <CalendarCell date={date} className={cellStyles} />}
                </CalendarGridBody>
            </CalendarGrid>
            {errorMessage && <Text slot="errorMessage" className="text-sm text-error-500">{errorMessage}</Text>}
        </AriaCalendar>
    );
}

export function CalendarHeader() {
    let { direction } = useLocale();

    return (
        <header className="flex items-center gap-1 pb-4 px-1 border-box">
            <Button variant="quiet" slot="previous">
                {direction === 'rtl' ? <ChevronRight aria-hidden size={18} /> : <ChevronLeft aria-hidden size={18} />}
            </Button>
            <Heading className="flex-1 font-body font-semibold [font-variation-settings:normal] text-base text-center mx-2 my-0 text-foreground" />
            <Button variant="quiet" slot="next">
                {direction === 'rtl' ? <ChevronLeft aria-hidden size={18} /> : <ChevronRight aria-hidden size={18} />}
            </Button>
        </header>
    );
}

export function CalendarGridHeader() {
    return (
        <AriaCalendarGridHeader>
            {(day) => (
                <CalendarHeaderCell className="text-xs text-muted font-semibold">
                    {day}
                </CalendarHeaderCell>
            )}
        </AriaCalendarGridHeader>
    )
}
