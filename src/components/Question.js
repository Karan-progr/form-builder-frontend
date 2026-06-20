import Choice from './Choice';
import './Question.css'
import { useState } from 'react';
function Question (props) {

    return (
        <div onClick={() => props.setActiveQuestion(props.question.q_id)} className="QuestionCard" style={{
        scale:
            props.activeQuestion === props.question.q_id
                ? "1.05"
                : "1"
    }}>
        <h2>{props.question.q_id}</h2>
        <textarea placeholder='Question' value={props.question.question} maxLength={100} onChange={(e)=>
            props.setQuestions(prev => 
                prev.map(q =>
                    q.q_id === props.question.q_id
                    ?{...q, question:e.target.value, type:props.question.type, options:[]}
                    :q
                )
            )
        }></textarea>
        <select className='type' value={props.question.type} onChange={(e) => {
            
            props.setQuestions( prev => prev.map(q =>
                q.q_id === props.question.q_id
                ?{...q, type:e.target.value}
                :q
            ))
            
            
            props.question.type = e.target.value
            console.log (props.question.type)
        }}>
            <option value="shortAnswer">Short Answer</option>
            <option value="multipleChoice">Multiple Choice</option>
        </select>
        {
            props.question.type === "shortAnswer"
            ?<p>Short Answer</p>
            :<Choice className="Choice" setQuestions = {props.setQuestions} questions = {props.questions} question = {props.question}/>
        }
        </div>
    )
}

export default Question;