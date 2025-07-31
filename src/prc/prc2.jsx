import userInput from "./userInput";

export default function FormData() {

    const firstNameProps = userInput('');
    const lastNameProps = userInput('');

    return (
        <>
            <h1><b><i>Form</i></b></h1>
            <br />
            <label>
                First Name :
                <input {...firstNameProps} />
            </label>
            <br />
            <label>
                Last Name :
                <input {...lastNameProps} />
            </label>
            <br />
            <p><b>Good Morning, {firstNameProps.value} {lastNameProps.value}</b></p>
        </>
    )
}