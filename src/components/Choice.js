import { useState } from "react";
import { MdCheckBoxOutlineBlank } from "react-icons/md";
import { FaRegCircle } from "react-icons/fa";
import "./Choice.css"
function Choice(props) {

    const optionList = props.question.options;

    return (<div className="Options">
            <button className="AddOptionBtn" onClick={(e) => {
                    e.preventDefault()
                    props.setQuestions (prev => prev.map((q) =>
                        q.q_id === props.question.q_id
                        ?{...q, options:[...optionList, `option${optionList.length + 1}`]}
                        :q
                    ))
                }}>Add option</button>

            {optionList.map((option, index) =>
                <div className="Option"> 
                    <FaRegCircle  className="Box" />
                    <input placeholder={option} value={optionList[index]} onChange={(e) =>{

                    const updatedOptionList = [...optionList];
                    updatedOptionList[index] = e.target.value;
                    
                    
                    props.setQuestions(prev => prev.map( q => 
                        q.q_id === props.question.q_id
                        ?{...q, options:updatedOptionList}
                        :q
                    ))
                    }} onClick={
                        (e) => e.target.select()
                    }></input>
                    <button className="CrossMark" onClick={(e)=>{
                        e.preventDefault();
                        if (optionList.length < 2) return;
                        const updatedOptionList = optionList.filter((_, i) => i !== index);
                        props.setQuestions (prev => prev.map((q) =>
                        q.q_id === props.question.q_id
                        ?{...q, options:[...updatedOptionList]}
                        :q
                    ))
                    }}>X</button>
                </div>
            )}

        </div>)
}

export default Choice;