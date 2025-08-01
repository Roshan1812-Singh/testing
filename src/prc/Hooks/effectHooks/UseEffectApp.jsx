import { useEffect, useState } from "react";

export default function HookCounter(){
    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = `You clicked ${count} times`;
    }, [count])

    return  (
        <div>
            <button onClick={() => setCount((prevCount) => prevCount + 1)}>
                Click {count} times{""}
            </button>
        </div>
    );
}