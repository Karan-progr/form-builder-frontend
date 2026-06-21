import { useNavigate } from "react-router-dom";
import "./ResponseContent.css"
import API_URL from "../config";

function ResponseContent(props) {

    const navigation = useNavigate()
    
    console.log (typeof props.responses.responses)

    return (
        <div className="ResponseContent">
            {
                props.responses.responses.map((response) =>
                    <div className="ResponseThumbnail"
                        onClick={() =>
                            navigation (`/response/${response.resId}`)
                        }
                    >
                        <h2 className="uid">{response.user_id}</h2>
                        <span className="date">01/01/2020</span>
                        <span className="time">20:30</span>
                        <span className="resId">{response.resId}</span>
                    </div>
                )
            }

        </div>
    )
}

export default ResponseContent;