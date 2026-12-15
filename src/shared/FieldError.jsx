export default function FieldError({ id, error }) {
    if (!error) return null;
    return <p id={id} className='field-error' role='alert'>{error}</p>;
}
