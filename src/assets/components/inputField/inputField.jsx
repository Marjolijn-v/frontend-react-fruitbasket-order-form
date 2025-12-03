function InputField( { label, details, type, name, state, handle}) {
    return (
        <label htmlFor={details}>
            {label}
            <input
                type={type}
                id={details}
                name={name}
                value={state}
                onChange={handle}
            />
        </label>
    )
}

export default InputField