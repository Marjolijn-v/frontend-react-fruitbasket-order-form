function Button( { type, handle, title }) {
    return (
        <button type={type}
                onClick={handle}>{title}
        </button>
    )
}

export default Button