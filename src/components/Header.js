import { useNavigate } from "react-router-dom";
import "./Header.css"
import API_URL from "../config";

function Header (props) {

    const navigate = useNavigate();

    async function handleSubmit() { 
        console.log({
            "title":props.formDetails[0],
            "description": props.formDetails[1],
            "questions":props.Questions
        }, console.log (typeof props.Questions))
        const res = await fetch(`${API_URL}/create-form`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify({
                "title":props.formDetails[0],
                "description": props.formDetails[1],
                "questions":props.Questions
                    // "title": "General Knowledge Quiz",
                    // "description": "Basic MCQ and Short Answer Questions",
                    // "questions": [
                    //     {
                    //         "q_id": 1,
                    //         "type": "multipleChoice",
                    //         "question": "What is the capital of India?",
                    //         "options": [
                    //             "Mumbai",
                    //             "Delhi",
                    //             "Chennai",
                    //             "Kolkata"
                    //         ]
                    //     },
                    //     {
                    //         "q_id": 2,
                    //         "type": "multipleChoice",
                    //         "question": "Which language runs in the browser?",
                    //         "options": [
                    //             "Java",
                    //             "Python",
                    //             "JavaScript",
                    //             "C++"
                    //         ]
                    //     },
                    //     {
                    //         "q_id": 3,
                    //         "type": "shortAnswer",
                    //         "question": "Who invented Node.js?",
                    //         "options": []
                    //     },
                    //     {
                    //         "q_id": 4,
                    //         "type": "shortAnswer",
                    //         "question": "What does HTML stand for?",
                    //         "options": []
                    //     }
                    // ]
                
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