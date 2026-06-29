import { useNavigate } from "react-router-dom";
import "./Header.css"
import API_URL from "../config";

function Header (props) {

    const navigate = useNavigate();
    const inputRef = props.inputRef;

    function highLight(element) {
        element.focus();
        element.style.borderColor = "red";
    }

    async function handleSubmit() { 
        console.log({
            "title":props.formDetails[0],
            "description": props.formDetails[1],
            "questions":props.Questions
        }, console.log (typeof props.Questions))


        if(props.formDetails[0].trim() === "" ){
            highLight(inputRef.current.title);
            return;
        }

        if(props.formDetails[1].trim() === "" ){
            highLight(inputRef.current.description)
            return;
        }

        for (const question of props.Questions) {
            if (question.question.trim() === "") {
                const el = inputRef.current[question.q_id];
                if (el) {
                    el.focus();
                    el.style.borderColor = "red";
                }
                return;
            }

            for (const option of question.options) {
                if (option.trim() === "") {
                    alert("An option is empty");
                    return;
                }
            }
        }

        const res = await fetch(`${API_URL}/create-form`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify({
                "title":props.formDetails[0],
                "description": props.formDetails[1],
                "questions":props.Questions
            })
        });
        const Id = await res.json();
        navigate (`/show-form-url/${Id}`);
    }
    return (
        <header>
            <h1 className="Heading">
                Forms
            </h1>
            <button onClick={handleSubmit}>Publish</button>
        </header>
    )
}

export default Header;