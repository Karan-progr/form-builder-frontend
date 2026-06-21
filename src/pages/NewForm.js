import CreateForm from './CreateForm'
import Header from '../components/Header';
import { useState } from 'react';
import './NewForm.css'
import { useRef } from 'react';

function NewForm () {
      const inputRef = useRef({});
      const [questions, setQuestions] = useState([{"q_id":1, "question":"what is your favorite food?", "type":"shortAnswer", "options":["option1"]}])
      const [formDetails, setFormDetails] = useState(["", ""])
      const [formId, setFormId] = useState("")
  return (
    <div className="NewForm">
      <Header inputRef = {inputRef} Questions={questions} formDetails = {formDetails} setFormDetails = {setFormDetails} formId = {formId} setFormId = {setFormId} />
      <CreateForm inputRef = {inputRef} questions={questions} setQuestions = {setQuestions} formDetails = {formDetails} setFormDetails = {setFormDetails} />
    </div>
  );
}

export default NewForm;
