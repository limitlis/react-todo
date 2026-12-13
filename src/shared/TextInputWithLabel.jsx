function TextInputWithLabel({
  elementId,
  labelText,
  onChange,
  ref,
  value,
  placeholder,
  hideLabel = false,
  className = '',
  ...props
}) {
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
                className={`input ${className}`}
                {...props}
            />
        </>
    )
}

export default TextInputWithLabel;
