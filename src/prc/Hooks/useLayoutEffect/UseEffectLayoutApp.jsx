import React, { useLayoutEffect, useState } from "react";

const UseEffectLayoutApp = () => {
    const [value, setValue] = useState("RSB");

    useLayoutEffect(() => {
        console.log(
            "UseLayoutEffect is called with the value of ",
            value
        );
    }, [value]);
    setTimeout(() => {
        setValue("Roshan Singh Baghel");
    }, 3000);

    return (
        <div
            style={{
                textAlign: "center",
                margin: "auto",
            }}
        >
            <h1 style={{ color: "green" }}>{value}</h1> is
            the greatest person in the world!
        </div>
    );

    
};

export default UseEffectLayoutApp;

