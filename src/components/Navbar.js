import { MdDelete } from "react-icons/md";
import { FaPlus } from "react-icons/fa";
import './Navbar.css'
import Question from "./Question";
function Navbar (props) {
    
    console.log (props.Questions)

    return (
        <div className="Navbar">
            <button className="Icon" onClick={() => {
                props.setQuestions(prev => [...props.Questions, {"q_id":prev.length+1,"question":"","options":["option1"], "type":"shortAnswer"}])
            }}><FaPlus /></button>
            <button className="Icon" onClick={() => {
                props.setQuestions( (prev) =>
                        prev.filter(Question => 
                        Question.q_id !== props.activeQuestion
                    ).map((question, index) =>( 
                        {...question, q_id: index + 1}
                    ))
                )

                
            }}><MdDelete /></button>
        </div>
    )
}

export default Navbar;