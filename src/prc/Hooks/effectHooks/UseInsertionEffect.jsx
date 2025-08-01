import { useInsertionEffect, useState } from "react"

export default function UseInsertion() {
    const [dynamic, setDynamic] = useState('green');

    const dynStyle = `
    .dynamic-element{
    color: ${dynamic},
    transiton: color  0.5s ease
    }
    `;

    useInsertionEffect(() => {

        const styleEle = document.createElement('style');
        
        styleEle.innerHTML = dynStyle;

        document.head.appendChild(styleEle);

        return() => {
            document.head.removeChild(styleEle);
        };
    }, [dynamic]);

    const btnFun = () => {
        setDynamic('red');
    }

    return(
        <div>
            <h1>Hello, Roshan</h1>
            <h3>Very Warm Goog Moring Sir</h3>
            <button onClick={btnFun}>Change Color</button>
        </div>
    );
}

