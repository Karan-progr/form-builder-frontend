import "./ResponseHeader.css"
import { IoSearch } from "react-icons/io5";
import API_URL from "../config";

function ResponseHeader({filters, count, title, setPrivateKey, privateKey, setResponses}) {
    return (
        <div className="ResponseHeader">
            <div className="title">
                <h1>{title}</h1>
                <input placeholder="Private Key" onChange={
                    (e) => {
                        setPrivateKey(e.target.value);
                    }
                }></input>
                <button onClick={
                    async (e) => {
                        e.preventDefault();
                        try {
                            const params = new URLSearchParams(filters);
                            const res = await fetch(`${API_URL}/get-responses?${params}`,{
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json'
                                },
                                body: JSON.stringify({
                                    privateKey:privateKey
                                })
                            });
                            const data = await res.json();
                            if (res.ok){
                                setResponses(data);
                                console.log (data);
                            }
                            else {
                                alert("Invalid Private Key")
                            }
                        } catch(msg) {
                            console.log (msg);
                        }
                    }
                }><IoSearch /></button>
            </div>
            <h3>{count} Responses</h3>
        </div>
    )
}

export default ResponseHeader;