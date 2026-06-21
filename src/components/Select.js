import { useRef, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import "./Select.css"

function Select ({ options, value, onChange }){

    const optionsRef = useRef(null);

    const [open, setOpen] = useState(false);

    return(
        <div className="Select">
            <button className={open? "BorderBtm":""}
                onClick={(e) => { e.preventDefault(); setOpen ((prev) => !prev)}}>{value}<span><IoIosArrowDown /></span></button>
            <div ref={(el) => {optionsRef.current = el}} className={`Options ${open? "Open":""}`}>
                {(
                    options.map((option) => 
                        <p 
                        onClick={() =>{
                            onChange(option)
                            setOpen(false)}
                        } className="Option">{option}</p>
                    )
                    )
                }
            
            </div>
        </div>
    )
}

export default Select;