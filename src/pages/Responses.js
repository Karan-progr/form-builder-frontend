import { useState } from "react";
import { useEffect } from "react";
import API_URL from "../config";
import ResponseHeader from "../components/ResponseHeader";
import ResponseFilter from "../components/ResponseFilter";
import ResponseContent from "../components/ResponseContent";
import "./Responses.css"

function Responses () {


    const [privateKey, setPrivatekey] = useState(null);
    
    const [responses, setResponses] = useState(null);
        // {
        //     form:{
        //         "title": "General Knowledge Quiz",
        //         "description": "Basic MCQ and Short Answer Questions",
        //         "questions": [
        //             {
        //                 "q_id": 1,
        //                 "type": "multipleChoice",
        //                 "question": "What is the capital of India?",
        //                 "options": [
        //                     "Mumbai",
        //                     "Delhi",
        //                     "Chennai",
        //                     "Kolkata"
        //                 ]
        //             },
        //             {
        //                 "q_id": 2,
        //                 "type": "multipleChoice",
        //                 "question": "Which language runs in the browser?",
        //                 "options": [
        //                     "Java",
        //                     "Python",
        //                     "JavaScript",
        //                     "C++"
        //                 ]
        //             },
        //             {
        //                 "q_id": 3,
        //                 "type": "shortAnswer",
        //                 "question": "Who invented Node.js?",
        //                 "options": []
        //             },
        //             {
        //                 "q_id": 4,
        //                 "type": "shortAnswer",
        //                 "question": "What does HTML stand for?",
        //                 "options": []
        //             }
        //         ]
        //     },
        //     responses:
        //         [
        //             {
        //                 "user_id": "Karan001",
        //                 "resId":"djdfew323fsdfe",
        //                 "form_id": 1,
        //                 "answers": [
        //                     {
        //                         "q_id": 1,
        //                         "answer": "Delhi"
        //                     },
        //                     {
        //                         "q_id": 2,
        //                         "answer": "JavaScript"
        //                     },
        //                     {
        //                         "q_id": 3,
        //                         "answer": "Ryan Dahl"
        //                     },
        //                     {
        //                         "q_id": 4,
        //                         "answer": "HyperText Markup Language"
        //                     }
        //                 ]
        //             },
        //             {
        //                 "user_id": "Ananya002",
        //                 "form_id": 1,
        //                 "resId":"djflw3423fsdfe",
        //                 "answers": [
        //                     {
        //                         "q_id": 1,
        //                         "answer": "Delhi"
        //                     },
        //                     {
        //                         "q_id": 2,
        //                         "answer": "JavaScript"
        //                     },
        //                     {
        //                         "q_id": 3,
        //                         "answer": "Ryan Dahl"
        //                     },
        //                     {
        //                         "q_id": 4,
        //                         "answer": "Hyper Text Markup Language"
        //                     }
        //                 ]
        //             },
        //             {
        //                 "user_id": "Rahul003",
        //                 "form_id": 1,
        //                 "resId":"dj3423fdsd34weda",
        //                 "answers": [
        //                     {
        //                         "q_id": 1,
        //                         "answer": "Mumbai"
        //                     },
        //                     {
        //                         "q_id": 2,
        //                         "answer": "Java"
        //                     },
        //                     {
        //                         "q_id": 3,
        //                         "answer": "Ryan Dahl"
        //                     },
        //                     {
        //                         "q_id": 4,
        //                         "answer": "HTML means HyperText Markup Language"
        //                     }
        //                 ]
        //             },
        //             {
        //                 "user_id": "Priya004",
        //                 "resId":"djflw3423d34weda",
        //                 "form_id": 1,
        //                 "answers": [
        //                     {
        //                         "q_id": 1,
        //                         "answer": "Delhi"
        //                     },
        //                     {
        //                         "q_id": 2,
        //                         "answer": "JavaScript"
        //                     },
        //                     {
        //                         "q_id": 3,
        //                         "answer": "Dahl"
        //                     },
        //                     {
        //                         "q_id": 4,
        //                         "answer": "HyperText Markup Language"
        //                     }
        //                 ]
        //             },
        //             {
        //                 "user_id": "Vikram005",
        //                 "resId":"djfldfdf4234rsfhdfe",
        //                 "form_id": 1,
        //                 "answers": [
        //                     {
        //                         "q_id": 1,
        //                         "answer": "Kolkata"
        //                     },
        //                     {
        //                         "q_id": 2,
        //                         "answer": "Python"
        //                     },
        //                     {
        //                         "q_id": 3,
        //                         "answer": "Ryan Dahl"
        //                     },
        //                     {
        //                         "q_id": 4,
        //                         "answer": "HyperText Markup Language"
        //                     }
        //                 ]
        //             }
        //         ]
        // }



    const [filters, setFilters] = useState({
        user_name:"",
        date:"newestFirst",
        resId:""
    })

    async function fetchResponses() {
        try {
            const res = await fetch(`${API_URL}/get-response`, {
                method: "POST",
                headers: {
                    "Content-Type": "text/plain"
                },
                body: privateKey
            });
            const forms = await res.json();
            setResponses(forms); 
        }
        catch (msg) {
            console.log (msg);
            setResponses(null);
        }

    }

    console.log (responses, "responses")

    // useEffect(() => {
    //     const fetchForm = async () => {
    //         await fetchResponses();
    //     };
    //     fetchForm();
    // }, []);
     
    return (
        <div className="Responses">
            <ResponseHeader filters = {filters} count = { responses && responses.responses.length || 0} 
                title = {responses && responses.form.title || ""} setPrivateKey={setPrivatekey} setResponses={setResponses} privateKey={privateKey}/>
            <ResponseFilter privateKey = {privateKey} responses = {responses} setResponses = {setResponses} filters = {filters} setFilters = {setFilters}/>
            <ResponseContent responses = {responses}/>
        </div>
    )
}

export default Responses;