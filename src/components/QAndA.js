import API_URL from '../config';
import './QAndA.css'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
function QAndA (props) {


    const [userName, setUserName] = useState("");
    
    const navigate = useNavigate();

    async function handleSubmit() {

        console.log (props.FormId);


        if (userName.trim() === ""){
            alert("Name is Mandatory");
            return;
        }

        for (const answer of props.Answers) {
            console.log (answer)
            if (answer.answer.trim() === ""){
                alert("Fill all the answers")
                return;
            }
        }
        
        const res = await fetch(`${ API_URL }/submit-response`,
            {
                method: "POST",
                headers: {
                    "Content-Type":"application/json"
                },
                body: JSON.stringify({
                    user_name:userName,
                    form_id:props.FormId,
                    answers:props.Answers,
                })
            }
        )

        navigate ("/submitted");


    }
    
    return (

        <form className='QAndA'>

            <input className='Name' placeholder='Name' 
            onChange={(e) => { setUserName(e.target.value) }} ></input>

            {props.Questions.map( (Question, index) => 
                <div className='Question' key={Question.q_id}> 
                    <h2 className='Qno'>{index + 1}</h2>
                    <h2 >{Question.question}</h2>
                        {
                            Question.type === "shortAnswer"
                            ?<input className='Answer' placeholder='Short Answer' name={Question.q_id} onChange={(e) => {
                            props.SetAnswers((prev)=>
                                prev.map((answer) => 
                                    answer.q_id === Question.q_id
                                    ?{...answer, "answer":e.target.value}
                                    :answer
                                )
                            )
                            }}></input>
                            :
                                Question.options.map((option, index) => 
                                    <>
                                        <input name={`question${Question.q_id}`} type="radio" id={`fjdh38r82${Question.q_id}${index}`} 
                                        value={option}
                                        onChange={(e) => {
                                            props.SetAnswers((prev)=>
                                            prev.map((answer) => 
                                                answer.q_id === Question.q_id
                                                ?{...answer, "answer":e.target.value}
                                                :answer
                                            )
                                        )
                                        }} 
                                        className='CheckBox'></input>
                                        <label className='box' htmlFor={`fjdh38r82${Question.q_id}${index}`}>{option}</label>
                                    </>
                                )
                            
                        }

                
                </div>
            )}
            <button className='SubmitBtn'onClick={(e) => {
                e.preventDefault();
                handleSubmit();
            }
            } >Submit</button>
        </form>
    )
}

export default QAndA;