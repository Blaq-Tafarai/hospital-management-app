import { InputHTMLAttributes, forwardRef } from 'react';
import { cva } from 'class-variance-authority';
import { X, Clock } from 'lucide-react';

const timepickerVariants = cva(
  'block w-full focus:outline-none py-3 text-foreground placeholder:text-muted-foreground disabled:opacity-50 disabled:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
  {
    variants: {
      variant: {
        outline: 'border-2 border-input bg-background focus:border-transparent',
        filled: 'border bg-muted focus:bg-background focus:border-border',
      },
      size: {
        sm: 'text-xs',
        md: 'text-sm',
        lg: 'text-base',
      },
      error: {
        true: 'ring-2 ring-destructive focus-visible:ring-2 focus-visible:ring-destructive',
      },
    },
    defaultVariants: {
      variant: 'outline',
      size: 'md',
    },
  }
);

interface TimePickerProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label?: string;
  error?: string;
  size?: "sm" | "md" | "lg";
  variant?: "outline" | "filled";
  clearable?: boolean;
  required?: boolean;
}

export const TimePicker = forwardRef<HTMLInputElement, TimePickerProps>(
  ({ label, error, size, variant, clearable, required, className, ...props }, ref) => {
    const hasValue = props.value && props.value !== '';
    const leftPadding = 'pl-10';
    const rightPadding = clearable && hasValue ? 'pr-10' : size === 'sm' ? 'pr-2' : size === 'lg' ? 'pr-4' : 'pr-3';
    const inputClass = `${timepickerVariants({ variant, size, error: !!error, className })} ${leftPadding} ${rightPadding}`;

    return (
      <div className="space-y-2">
        {label && (
          <label htmlFor={props.id} className="block text-sm font-medium text-foreground">
            {label}
            {required && <span className="text-destructive ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <input
            ref={ref}
            type="time"
            className={inputClass}
            {...props}
          />
          {clearable && hasValue && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                props.onChange?.({ target: { value: '' } } as any);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        {error && (
          <p className="text-sm text-destructive flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            {error}
          </p>
        )}
      </div>
    );
  }
);

TimePicker.displayName = 'TimePicker';
