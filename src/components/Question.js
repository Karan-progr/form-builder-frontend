import Select from './Select';
import './Question.css'
import Choice from './Choice'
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
                    ?{...q, question:e.target.value, type:props.question.type}
                    :q
                )
            )
        } ref={(el) => {
            props.inputRef.current[props.question.q_id] = el;
        }}
        onInput={(e) => {
            e.target.style.height = "auto"
            e.target.style.height = e.target.scrollHeight + "px";
        }}
        ></textarea>
        <Select options={["Short Answer", "Multiple Choice"] } value = {props.question.type === "shortAnswer"
            ?"Short Answer"
            :"Multiple Choice"
        } onChange = {(type) => {
            props.setQuestions(prev => 
                prev.map(q =>
                    q.q_id === props.question.q_id
                    ?{...q, type: type==="Short Answer"
                        ?"shortAnswer"
                        :"multipleChoice"
                    }
                    :q
                )
            )
        }}/>
        {
            props.question.type === "shortAnswer"
            ?<p class>Short Answer</p>
            :<Choice inputRef = {props.inputRef} className="Choice" setQuestions = {props.setQuestions} questions = {props.questions} question = {props.question}/>
        }
        </div>
    )
}

export default Question;