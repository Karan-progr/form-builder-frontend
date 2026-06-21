import './CreateForm.css'
import Navbar from '../components/Navbar';
import Question from "../components/Question";
import { useState } from 'react';
import { useRef } from 'react';

function CreateForm (props){

    const inputRef = props.inputRef;

    const [activeQuestion, setActiveQuestion] = useState(null);

    return (
        <div className="CreateForm">
            <Navbar className="Navbar" Questions = {props.questions} setQuestions = {props.setQuestions} 
            activeQuestion = {activeQuestion} setActiveQuestion = {setActiveQuestion} />
            <form>
                <div className='FormDetails'>
                    <input placeholder="Title" className="Title" ref={(el)=>{
                        inputRef.current.title = el;
                    }} required onChange={(e)=>{
                        props.setFormDetails(prev => [e.target.value, prev[1]])
                    }}>
                        
                    </input>
                    <input placeholder='Description' ref={(el)=>{
                        inputRef.current.description = el;
                    }}className='Description' required onChange={(e)=>{
                        props.setFormDetails(prev => [prev[0], e.target.value])
                    }}>
                    </input>
                </div>
                {props.questions.map((question, index) => 
                <Question question = {question} questions = {props.questions} setQuestions = {props.setQuestions} activeQuestion = {activeQuestion} setActiveQuestion = {setActiveQuestion}
                inputRef = {inputRef}/>)
                }
            </form>
        </div>
    )
}
export default CreateForm;