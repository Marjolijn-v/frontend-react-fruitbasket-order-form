
import './App.css'
import {useState} from "react";


function App() {
    const [counterStrawberries, setCounterStrawberries] = useState(0);
    const [counterBananas, setCounterBananas] = useState(0);
    const [counterApples, setCounterApples] = useState(0);
    const [counterKiwis, setCounterKiwis] = useState(0);
    const [formState, setFormState] = useState({
        firstname: '',
        lastname: '',
        age: 0,
        postcode: '',
        frequency: 'weekly',
        moment: 'day',
        message: '',
        newsletter: false,

    })


    function handleSubmit(e) {
        e.preventDefault();
        console.log(counterStrawberries, counterBananas, counterApples, counterKiwis, formState)
    }

    function handleChange(e) {
        const changedFieldName = e.target.name;
        const newValue = e.target.type === "checkbox" ? e.target.checked : e.target.value;

        setFormState({
            ...formState,
            [changedFieldName]: newValue,
        })
    }


    return (
        <>
            <h1>Fruitmand bezorgservice</h1>
            <section className="products">
                <article className="product-counter">
                    <p><strong>🍓 Aardbeien</strong></p>
                    <div className="counter-wrapper">
                        <button type="button"
                                onClick={() => setCounterStrawberries(counterStrawberries - 1)}
                                disabled={counterStrawberries === 0}
                        >-
                        </button>
                        <p>{counterStrawberries}</p>
                        <button type="button" onClick={() => setCounterStrawberries(counterStrawberries + 1)}>+</button>
                    </div>
                </article>
                <article className="product-counter">
                    <p><strong>🍌 Bananen</strong></p>
                    <div className="counter-wrapper">
                        <button type="button"
                                onClick={() => setCounterBananas(counterBananas - 1)}
                                disabled={counterBananas === 0}
                        > -
                        </button>
                        <p>{counterBananas}</p>
                        <button type="button" onClick={() => setCounterBananas(counterBananas + 1)}>+</button>
                    </div>
                </article>
                <article className="product-counter">
                    <p><strong>🍎 Appels</strong></p>
                    <div className="counter-wrapper">
                        <button type="button"
                                onClick={() => setCounterApples(counterApples - 1)}
                                disabled={counterApples === 0}
                        >-
                        </button>
                        <p>{counterApples}</p>
                        <button type="button" onClick={() => setCounterApples(counterApples + 1)}>+</button>
                    </div>
                </article>
                <article className="product-counter">
                    <p><strong>🥝 Kiwi</strong></p>
                    <div className="counter-wrapper">
                        <button type="button"
                                onClick={() => setCounterKiwis(counterKiwis - 1)}
                                disabled={counterKiwis === 0}
                        >-
                        </button>
                        <p>{counterKiwis}</p>
                        <button type="button" onClick={() => setCounterKiwis(counterKiwis + 1)}>+</button>
                    </div>
                </article>

                <button type="button"
                        onClick={() => (setCounterKiwis(0), setCounterApples(0), setCounterBananas(0), setCounterStrawberries(0))}>Reset
                </button>
            </section>
            <form onSubmit={handleSubmit}>
                <fieldset>
                    <label htmlFor="details-firstname">
                        Voornaam:
                        <input
                            type="text"
                            id="details-firstname"
                            name="firstname"
                            value={formState.firstname}
                            onChange={handleChange}
                        />
                    </label>
                    <label htmlFor="details-lastname">
                        Achternaam:
                        <input
                            type="text"
                            id="details-lastname"
                            name="lastname"
                            value={formState.lastname}
                            onChange={handleChange}
                        />
                    </label>
                    <label htmlFor="details-age">
                        Leeftijd:
                        <input type="number"
                               id="details-age"
                               name="age"
                               value={formState.age}
                               placeholder="0"
                               onChange={handleChange}/>
                    </label>
                    <label htmlFor="details-postcode">
                        Postcode:
                        <input type="text"
                               id="details-postcode"
                               name="postcode"
                               value={formState.postcode}
                               placeholder="0000AB"
                               onChange={handleChange}
                        />
                    </label>
                </fieldset>
                <fieldset>
                    <label htmlFor="frequency-select">
                        Bezorgfrequentie:
                        <select name="frequency"
                                id="frequency-select"
                                value={formState.moment}
                                onChange={handleChange}>
                            <option value="weekly">Iedere week</option>
                            <option value="two-weekly">Iedere twee weken</option>
                            <option value="monthly">Iedere maand</option>
                        </select>
                    </label>
                    <div>
                        <input type="radio"
                               id="day-or-evening"
                               name="moment"
                               value="day"
                               checked={formState.moment === "day"}
                               onChange={handleChange}/>
                        <label htmlFor="day-or-evening">Overdag</label>
                    </div>
                    <div>
                        <input type="radio"
                               id="day-or-evening"
                               name="moment"
                               value="evening"
                               checked={formState.moment === "evening"}
                               onChange={handleChange}
                        />
                        <label htmlFor="day-or-evening">Avond</label>
                    </div>
                </fieldset>
                <fieldset>
                    <label htmlFor="add-message">
                        Opmerking:
                        <textarea name="message"
                                  id="add-message"
                                  cols="30"
                                  rows="10"
                                  value={formState.message}
                                  onChange={handleChange}
                        />
                    </label>
                    <label htmlFor="form-newsletter">
                        <input
                            type="checkbox"
                            id="form-newsletter"
                            name="newsletter"
                            checked={formState.newsletter}
                            onChange={handleChange}
                        />
                        Ik schrijf me in voor de nieuwsbrief
                    </label>
                </fieldset>


                <button type="submit">Versturen</button>

            </form>


        </>
    )
}

export default App
