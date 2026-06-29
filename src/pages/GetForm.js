import { useEffect, useState } from "react";
import QAndA from "../components/QAndA";
import "./GetForm.css"
import { useNavigate, useParams } from "react-router-dom";
import API_URL from "../config";
function GetForm() {

    const { FormId } = useParams();

    const [data, setData] = useState(null);

    const navigate = useNavigate();

    const [answers, setAnswers] = useState([]);

    async function fetchForm() {
        const res = await fetch(`${API_URL}/get-form/${FormId}`);
        const data = await res.json();
        if (res.ok)
            setData(data);
        else 
            navigate('/form-not-found')
        console.log (data);
    }

    useEffect(() => {
        fetchForm()
    }, []);


    useEffect(() => {
        if (!data) return;
        setAnswers(
            data.questions.map((question) => ({
                q_id: question.q_id,
                answer: ""
            })) || null
        );
    }, [data]);

    return(
        <>
            {data && <><div className="FormDetails">
                <h1>{data["title"]}</h1>
                <p>{data["description"]}</p>
            </div>
            <QAndA Answers={answers} SetAnswers={setAnswers} FormId = {FormId} Questions={data["questions"]} /></> }

            {
                !data && <h1 className="PageNotFound">Fetching...</h1>
            }
        </>
    )
}

export default GetForm;