import { useEffect, useState } from "react";
import QAndA from "./src/components/QAndA";
import "./GetForm.css"
import { useParams } from "react-router-dom";
import API_URL from "./src/config";
function ShowResponse() {

    const { FormId } = useParams();

    const [data, setData] = useState({
        "form_id": 1,
        "title": "Survey",
        "description": "Student Survey",
        "questions": [
            {
            "q_id": 1,
            "question": "hello",
            "type": "multipleChoice",
            "options":["option1", "option2"]
            },
            {
            "q_id": 2,
            "question": "how",
            "type": "multipleChoice",
            "options":["option1", "option2"]
            },
            {
            "q_id": 3,
            "question": "are",
            "type": "multipleChoice",
            "options":["option1", "option2"]
            }
        ]
        });

    async function fetchForm() {
        const res = await fetch(`${API_URL}/get-form/${FormId}`);
        const data = await res.json();
        setData(data);
        console.log (data);
    }

    useEffect(() => {
        fetchForm()
    }, []);

    const [answers, setAnswers] = useState(data["questions"].map((question) => ({
        "q_id":question.q_id,
        answer:""
    })));

    useEffect(() => {
    setAnswers(
            data.questions.map((question) => ({
                q_id: question.q_id,
                answer: ""
            }))
        );
    }, [data]);

    return(
        <>
            <div className="FormDetails">
                <h1>{data["title"]}</h1>
                <p>{data["description"]}</p>
            </div>
            <QAndA Answers={answers} SetAnswers={setAnswers} FormId = {FormId} Questions={data["questions"]} />
        </>
    )
}

export default ShowResponse;