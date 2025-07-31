import { useState } from "react";

export default function UserInput(initialState) {
    const [value , setValue] = useState(initialState);

    function handleChange(e){
        setValue(e.target.value);
    }

    const inputProps = {
        value: value,
        onChange: handleChange,
    };

    return inputProps;
}