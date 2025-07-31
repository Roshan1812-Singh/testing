import { useRef } from "react";

export function UserReference(){
    const focusPoint = useRef(null);

    const onClickHandler = () => {
        focusPoint.current.value = 
            "The Netlink Software Private Limited is also Situated in Bhpoal Madhya Pradesh"
            focusPoint.current.focus();
    };

    return (
        <>
            <div>
                <button onClick={onClickHandler}>
                    ACTION
                </button>
            </div>

            <label>
                Clickk On the ACTION button to see the purpose!
            </label>
            <textarea ref={focusPoint} />
        </>
    )
}