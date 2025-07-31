import { forwardRef, useImperativeHandle, useRef } from "react";

function Input(props, ref) {
    const btn = useRef();

    useImperativeHandle(ref, () => ({
        focus: () => {
            console.log("Input is in Focus Object!")
        }
    }));
    return <input ref={btn} {...props} placeholder="Type Here" />
}

export default forwardRef(Input);