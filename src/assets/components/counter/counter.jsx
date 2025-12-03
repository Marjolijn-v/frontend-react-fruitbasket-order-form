function Counter( { counter, setCounter, fruit}) {
    function handleClickMinus() {
        setCounter(counter - 1);
    }

    function handleClickPlus() {
        setCounter(counter + 1);
    }

    return (
        <article className="product-counter">
            <p><strong>{fruit}</strong></p>
            <div className="counter-wrapper">
                <button type="button"
                        onClick={handleClickMinus}
                        disabled={counter === 0}
                >-
                </button>
                <p>{counter}</p>
                <button type="button" onClick={handleClickPlus}>+</button>
            </div>
        </article>
    )
}
 export default Counter



