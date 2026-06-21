import { useState } from "react";
import API_URL from "../config";
import ResponseHeader from "../components/ResponseHeader";
import ResponseFilter from "../components/ResponseFilter";
import ResponseContent from "../components/ResponseContent";

function Responses () {
    
    const [responses, setResponses] = useState(
        {
            form:{
                "title": "General Knowledge Quiz",
                "description": "Basic MCQ and Short Answer Questions",
                "questions": [
                    {
                        "q_id": 1,
                        "type": "multipleChoice",
                        "question": "What is the capital of India?",
                        "options": [
                            "Mumbai",
                            "Delhi",
                            "Chennai",
                            "Kolkata"
                        ]
                    },
                    {
                        "q_id": 2,
                        "type": "multipleChoice",
                        "question": "Which language runs in the browser?",
                        "options": [
                            "Java",
                            "Python",
                            "JavaScript",
                            "C++"
                        ]
                    },
                    {
                        "q_id": 3,
                        "type": "shortAnswer",
                        "question": "Who invented Node.js?",
                        "options": []
                    },
                    {
                        "q_id": 4,
                        "type": "shortAnswer",
                        "question": "What does HTML stand for?",
                        "options": []
                    }
                ]
            },
            responses:
                [
                    {
                        "user_id": "Karan001",
                        "resId":"djdfew323fsdfe",
                        "form_id": 1,
                        "answers": [
                            {
                                "q_id": 1,
                                "answer": "Delhi"
                            },
                            {
                                "q_id": 2,
                                "answer": "JavaScript"
                            },
                            {
                                "q_id": 3,
                                "answer": "Ryan Dahl"
                            },
                            {
                                "q_id": 4,
                                "answer": "HyperText Markup Language"
                            }
                        ]
                    },
                    {
                        "user_id": "Ananya002",
                        "form_id": 1,
                        "resId":"djflw3423fsdfe",
                        "answers": [
                            {
                                "q_id": 1,
                                "answer": "Delhi"
                            },
                            {
                                "q_id": 2,
                                "answer": "JavaScript"
                            },
                            {
                                "q_id": 3,
                                "answer": "Ryan Dahl"
                            },
                            {
                                "q_id": 4,
                                "answer": "Hyper Text Markup Language"
                            }
                        ]
                    },
                    {
                        "user_id": "Rahul003",
                        "form_id": 1,
                        "resId":"dj3423fdsd34weda",
                        "answers": [
                            {
                                "q_id": 1,
                                "answer": "Mumbai"
                            },
                            {
                                "q_id": 2,
                                "answer": "Java"
                            },
                            {
                                "q_id": 3,
                                "answer": "Ryan Dahl"
                            },
                            {
                                "q_id": 4,
                                "answer": "HTML means HyperText Markup Language"
                            }
                        ]
                    },
                    {
                        "user_id": "Priya004",
                        "resId":"djflw3423d34weda",
                        "form_id": 1,
                        "answers": [
                            {
                                "q_id": 1,
                                "answer": "Delhi"
                            },
                            {
                                "q_id": 2,
                                "answer": "JavaScript"
                            },
                            {
                                "q_id": 3,
                                "answer": "Dahl"
                            },
                            {
                                "q_id": 4,
                                "answer": "HyperText Markup Language"
                            }
                        ]
                    },
                    {
                        "user_id": "Vikram005",
                        "resId":"djfldfdf4234rsfhdfe",
                        "form_id": 1,
                        "answers": [
                            {
                                "q_id": 1,
                                "answer": "Kolkata"
                            },
                            {
                                "q_id": 2,
                                "answer": "Python"
                            },
                            {
                                "q_id": 3,
                                "answer": "Ryan Dahl"
                            },
                            {
                                "q_id": 4,
                                "answer": "HyperText Markup Language"
                            }
                        ]
                    }
                ]
        }
    );

    async function fetchForms() {
        const res = await fetch (`${API_URL}/get-responses`);
        const forms = await res.json();

    }
    
    return (
        <>
            <ResponseHeader/>
            <ResponseFilter responses = {responses} setResponses = {setResponses}/>
            <ResponseContent responses = {responses}/>
        </>
    )
}

export default Responses;