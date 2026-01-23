import { CalendarIcon } from 'lucide-react';
import {
    DatePicker as AriaDatePicker,
    DatePickerProps as AriaDatePickerProps,
    DateValue,
    ValidationResult
} from 'react-aria-components';
import { Calendar } from './Calendar';
import { DateInput } from './DateField';
import { Description, FieldError, FieldGroup, Label } from './Field';
import { Popover } from './Popover';
import { composeTailwindRenderProps } from '../lib/utils';
import { FieldButton } from './FieldButton';

export interface DatePickerProps<T extends DateValue>
    extends AriaDatePickerProps<T> {
    label?: string;
    description?: string;
    errorMessage?: string | ((validation: ValidationResult) => string);
}

export function DatePicker<T extends DateValue>(
    { label, description, errorMessage, ...props }: DatePickerProps<T>
) {
    return (
        <AriaDatePicker {...props} className={composeTailwindRenderProps(props.className, 'group flex flex-col gap-1 font-sans')}>
            {label && <Label>{label}</Label>}
            <FieldGroup className="flex items-center justify-center text-center p-2 w-auto cursor-text disabled:cursor-default">
                <FieldButton className="w-6 outline-offset-0">
                    <CalendarIcon aria-hidden className="w-4 h-4" />
                </FieldButton>
            </FieldGroup>
            {description && <Description>{description}</Description>}
            <FieldError>{errorMessage}</FieldError>
            <Popover className="p-2">
                <Calendar />
            </Popover>
        </AriaDatePicker>
    );
}
