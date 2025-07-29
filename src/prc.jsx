import { useState } from "react";

const person = {
    name: 'Gregorio Y. Zara',
    theme: {
        backgroundColor: 'black',
        color: 'pink'
    }
};

export default function MyApp() {

    const [count, setCount] = useState(0);

    function handleClick() {
        setCount(count + 1)
    }
    return (
        <>
            <h1>Hedy Lamarr's Todos</h1>
            <img
                src="https://i.imgur.com/yXOvdOSs.jpg"
                alt="Hedy Lamarr"
                className="photo"
            />
            <ul>
                <li>Invent new traffic lights</li>
                <li>Rehearse a movie scene</li>
                <li>Improve the spectrum technology</li>
            </ul>

            <div>
                <h1>Image of Katherine Johnson</h1>
                <img
                    src="https://i.imgur.com/MK3eW3Am.jpg"
                    alt="Katherine Johnson"
                />
                <div>
                    <h2>Counters That Update Separately</h2>
                    <MyButton count={count} onClick={handleClick} />
                    <MyButton count={count} onClick={handleClick} />
                </div>
            </div>

            <div style={person.theme}>
                <h1>{person.name}'s Todos</h1>
                <img
                    className="avatar"
                    src="https://i.imgur.com/7vQD0fPs.jpg"
                    alt="Gregorio Y. Zara"
                />
                <ul>
                    <li>Improve the videophone</li>
                    <li>Prepare aeronautics lectures</li>
                    <li>Work on the alcohol-fuelled engine</li>
                </ul>
            </div>

            
        </>
    );
}

function MyButton({ count, onClick }) {
    return (
        <button onClick={onClick}>
            Clicked {count} times!
        </button>
    );
}