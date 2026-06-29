import { useNavigate } from "react-router-dom";
import "./ResponseContent.css"
import API_URL from "../config";
import { useState } from "react";

function ResponseContent(props) {

    const navigation = useNavigate()
    
    const [expanded, setExpanded] = useState(null);
    console.log (props.responses, "inside Content")

    return (
        <div className="ResponseContent">
            {props.responses &&
                props.responses.responses.map((response) =>
                    <div className="ResponseThumbnail">
                        <h2 className="uid">{response.user_name}</h2>
                        <span className="date">{new Date(response.date).toLocaleDateString("en-US", {
                                                                                                month: "short",
                                                                                                day: "numeric",
                                                                                                year: "numeric"
                                                                                            })}</span>
                        <span className="time">{new Date(response.date).toLocaleTimeString([], {
                                                                                                hour: "2-digit",
                                                                                                minute: "2-digit"
                                                                                                })}</span>
                        <span className="resId">{response._id}</span>
                        <button className="expandBtn" onClick={() =>
                            setExpanded(
                                expanded === response._id
                                ?null
                                :response._id
                            )
                        }>{expanded === response._id? "Collapsed":"Expand"}</button>
                        <div className={`BriefResponse ${expanded === response._id?"expand":""}`}>
                            {
                                props.responses.form[0].questions.map((question) => 
                                    <div className="QplusA">
                                        <h2 className="qno">{question.q_id}</h2>
                                        <h2 className="question">{question.question}</h2>
                                        <h3 className="answer">{response.answers.find((ans) => ans.q_id === question.q_id)?.answer}</h3>
                                    </div>
                                )
                            }
                        </div>
                    </div>
                )
            }

            {
                !props.responses && 
                <div className="PrivateKeyErr">
                    <h1>Please Enter a valid Private Key</h1>
                </div>
            }

        </div>
    )
}

export default ResponseContent; 