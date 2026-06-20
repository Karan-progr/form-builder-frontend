import "./FormIdPage.css"
import { FaCopy } from "react-icons/fa";

import { useParams } from "react-router-dom";

function FormIdPage () {

    const { FormId } = useParams();
    
    async function cpyUrl() {
        const url = `${window.location.origin}/get-form/${FormId}`;

        await navigator.clipboard.writeText(url);
    }
    
    return(
        <div className="popup">
            <div className="border-box">
                <h1 className="msg">Your form Url</h1><br /><p className="Url"> {window.location.origin}/get-form/{FormId}
                <button onClick={ cpyUrl }><FaCopy /></button></p>
            </div>
        </div>
    )
}

export default FormIdPage;