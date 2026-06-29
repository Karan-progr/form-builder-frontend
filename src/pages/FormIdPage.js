import { useEffect, useState } from "react";
import "./FormIdPage.css"
import { FaCopy } from "react-icons/fa";

import { useParams } from "react-router-dom";
import API_URL from "../config";

function FormIdPage () {

    const { FormId } = useParams();

    const [privateKey, setPrivateKey] = useState("Fetching your private key... ");
    
    async function cpyUrl() {
        const url = `${window.location.origin}/get-form/${FormId}`;

        await navigator.clipboard.writeText(url);
    }

    async function cpyPvtKey (){
        await navigator.clipboard.writeText(privateKey);
    }

    async function getPrivateKey() {
        const res = await fetch(`${API_URL}/show-form-url/${FormId}`)
        const privateKey = await res.text();
        console.log (privateKey);
        setPrivateKey(privateKey);
    }

    useEffect(() => {
        const fetchKey = async () => {
            await getPrivateKey();
        };
        fetchKey();
    }, []);

    
    return(
        <div className="popup">
            <div className="border-box">
                <h1 className="msg">Your form Url</h1><br /><p className="Url"> {window.location.origin}/get-form/{FormId}
                <button onClick={ cpyUrl }><FaCopy /></button></p>
                <br/><br/><br/>
                <h1 className="msg">Your Private Key</h1><br /><p className="Url"> {privateKey}
                <button onClick={ cpyPvtKey }><FaCopy /></button></p>
            </div>
        </div>
    )
}

export default FormIdPage;