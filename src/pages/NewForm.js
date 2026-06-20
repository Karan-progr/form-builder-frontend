import CreateForm from './CreateForm'
import Header from '../components/Header';
import { useState } from 'react';
import './NewForm.css'

function NewForm () {
      const [questions, setQuestions] = useState([{"q_id":1, "question":"what is your favorite food?", "type":"shortAnswer", "options":["option1"]}])
      const [formDetails, setFormDetails] = useState(["", ""])
      const [formId, setFormId] = useState("")
  return (
    <div className="NewForm">
      <Header Questions={questions} formDetails = {formDetails} setFormDetails = {setFormDetails} formId = {formId} setFormId = {setFormId} />
      <CreateForm questions={questions} setQuestions = {setQuestions} formDetails = {formDetails} setFormDetails = {setFormDetails} />
    </div>
  );
}

export default NewForm;
