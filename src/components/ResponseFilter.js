import { useEffect, useState } from "react";
import "./ResponseFilter.css"
import API_URL from "../config";
import Select from "../components/Select";

function ResponseFilter(props) {

    const dateOptions = ["Newest", "Oldest"];
    const [dateOption, setOptionDate] = useState("Newest");

    useEffect(() => {
        console.log (dateOption);
        props.setFilters((prev) => ({...prev, date:dateOption === "Newest"?"newestFirst":"oldestFirst"}))
        console.log (props.filters)
    },[dateOption])

    return (
        <div className="ResponseFilter">
            <input id="uid" placeholder="Username / ID"
                onChange={(e)=>{
                    props.setFilters((prev) => ({...prev, user_name:e.target.value}))
                }}
            ></input>

            <Select options={dateOptions} value={dateOption} onChange={setOptionDate}/>

            <input id="responseId" placeholder="Response ID"
                onChange={(e)=>{
                    props.setFilters((prev) => ({...prev, resId:e.target.value}))
                }}
            ></input>
            <button
                onClick={ async (e) => {
                    e.preventDefault();
                    const params = new URLSearchParams(props.filters);
                    const res = await fetch(`${API_URL}/get-responses?${params}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            privateKey:props.privateKey
                        })
                    });
                    const data = await res.json();
                    props.setResponses(data);
                }}
            >Apply</button>
        </div>
    )
}

export default ResponseFilter;