
import './App.css'
import {useState} from "react";
import Counter from "./assets/components/counter/counter.jsx";
import InputField from "./assets/components/inputField/inputField.jsx";
import Button from "./assets/components/button/button.jsx";


function App() {
    const [counterStrawberries, setCounterStrawberries] = useState(0);
    const [counterBananas, setCounterBananas] = useState(0);
    const [counterApples, setCounterApples] = useState(0);
    const [counterKiwis, setCounterKiwis] = useState(0);
    const [formState, setFormState] = useState({
        firstname: '',
        lastname: '',
        age: 0,
        postcode: '0000AB',
        frequency: 'weekly',
        moment: 'day',
        message: '',
        newsletter: false,
    })


    function handleSubmit(e) {
        e.preventDefault();
        console.log(formState)
        console.log(`
        Strawberries: ${counterStrawberries}
        Bananas: ${counterBananas}
        Apples: ${counterApples}
        Kiwi's: ${counterKiwis}
        `)
    }

    function handleChange(e) {
        const changedFieldName = e.target.name;
        const newValue = e.target.type === "checkbox" ? e.target.checked : e.target.value;

        setFormState({
            ...formState,
            [changedFieldName]: newValue,
        })
    }

    function handleReset() {
        setCounterKiwis(0)
        setCounterApples(0)
        setCounterBananas(0)
        setCounterStrawberries(0)
    }


    return (
        <>
            <h1>Fruitmand bezorgservice</h1>
            <section className="products">
                <Counter
                    fruit="🍓 Aardbeien"
                    counter={counterStrawberries}
                    setCounter={setCounterStrawberries}
                />
                <Counter
                    fruit="🍌 Bananen"
                    counter={counterBananas}
                    setCounter={setCounterBananas}
                />
                <Counter
                    fruit="🍎 Appels"
                    counter={counterApples}
                    setCounter={setCounterApples}
                />
                <Counter
                    fruit="🥝 Kiwi's"
                    counter={counterKiwis}
                    setCounter={setCounterKiwis}
                />
                <Button
                    type="button"
                    handle={handleReset}
                    title="Reset"
                />
            </section>
            <form onSubmit={handleSubmit}>
                <fieldset>
                    <InputField
                        label="Voornaam:"
                        details="details-firstname"
                        type="text"
                        name="firstname"
                        state={formState.firstname}
                        handle={handleChange}
                    />
                    <InputField
                        label="Achternaam:"
                        details="details-lastname"
                        type="text"
                        name="lastname"
                        state={formState.lastname}
                        handle={handleChange}
                    />
                    <InputField
                        label="Leeftijd:"
                        details="details-age"
                        type="number"
                        name="age"
                        state={formState.age}
                        handle={handleChange}
                    />
                    <InputField
                        label="Postcode:"
                        details="details-postcode"
                        type="text"
                        name="postcode"
                        state={formState.postcode}
                        handle={handleChange}
                    />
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


                <Button
                    type="submit"
                    title="Verzenden"
                />

            </form>


        </>
    )
}

export default App
