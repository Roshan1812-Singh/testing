import { useLayoutEffect, useState } from "react"

const UseLayoutEffect = () => {
    const [value, setValue] = useState('RSB');

    useLayoutEffect(() => {
        console.log("The effect is called by the value", value);
    }, [value]);

    setTimeout(() => {
        setValue("Rajneesh Singh Baghel");
    }, 2000);

    return (
        <div style={{
                textAlign: "center",
                margin: "auto"
            }}>
            <h1 >{value}</h1>
            is the greatest person in the world
        </div>
    );

}
export default UseLayoutEffect;