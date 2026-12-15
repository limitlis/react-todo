import FieldError from '@/shared/FieldError.jsx';

// The character count appears once the text is within 20% of the limit.
const COUNT_FROM = 0.8;

function TextInputWithLabel({
  elementId,
  labelText,
  onChange,
  ref,
  value,
  placeholder,
  hideLabel = false,
  className = '',
  error = '',
  maxLength,
  ...props
}) {
    const errorId = `${elementId}-error`;
    const showCount = maxLength && value.length >= maxLength * COUNT_FROM;

    return (
        <>
            {labelText && (
                <label htmlFor={elementId} className={hideLabel ? 'sr-only' : 'label'}>{labelText}</label>
            )}
            <input
                type='text'
                id={elementId}
                ref={ref}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                maxLength={maxLength}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className={`input ${className}`}
                {...props}
            />
            <FieldError id={errorId} error={error} />
            {showCount && (
                <p className='field-count' data-at-limit={value.length >= maxLength}>
                    {value.length} / {maxLength}
                </p>
            )}
        </>
    )
}

export default TextInputWithLabel;
