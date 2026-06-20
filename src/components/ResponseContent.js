import "./ResponseContent.css"

function ResponseContent(props) {
    
    console.log (typeof props.responses.responses)

    return (
        <div className="ResponseContent">
            {
                props.responses.responses.map((response) =>
                    <div className="ResponseThumbnail">
                        <h2 className="uid">{response.user_id}</h2>
                        <span className="date">01/01/2020</span>
                        <span className="time">20:30</span>
                        <span className="resId">dfkj21-4j4f34lsfj243-dfa</span>
                    </div>
                )
            }

        </div>
    )
}

export default ResponseContent;