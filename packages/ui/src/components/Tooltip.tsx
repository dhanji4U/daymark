import { Tooltip as ReactTooltip, ITooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';

export interface TooltipProps extends Omit<ITooltip, 'id'> {
    /**
     * Unique identifier for the tooltip.
     * Elements that want to trigger this tooltip should have
     * data-tooltip-id={id} and data-tooltip-content="..." attributes.
     */
    id: string;
}

/**
 * Tooltip component wrapper around react-tooltip.
 * 
 * Usage:
 * 1. Add data-tooltip-id="my-tooltip" and data-tooltip-content="Tooltip text" to trigger elements
 * 2. Render <Tooltip id="my-tooltip" /> somewhere in the component
 * 
 * @example
 * ```tsx
 * <button data-tooltip-id="my-tooltip" data-tooltip-content="Click me!">
 *   Hover me
 * </button>
 * <Tooltip id="my-tooltip" />
 * ```
 */
export function Tooltip({ id, ...props }: TooltipProps) {
    return (
        <ReactTooltip
            id={id}
            style={{
                backgroundColor: 'var(--color-surface-overlay)',
                color: 'var(--color-foreground)',
                borderRadius: 'var(--radius-lg)',
                padding: '8px 12px',
                fontSize: '12px',
                fontFamily: 'var(--font-body)',
                boxShadow: 'var(--shadow-lg)',
                zIndex: 9999,
                ...props.style,
            }}
            {...props}
        />
    );
}

/**
 * Helper to generate tooltip data attributes for an element.
 */
export function tooltipProps(id: string, content: string) {
    return {
        'data-tooltip-id': id,
        'data-tooltip-content': content,
    };
}
