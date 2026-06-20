import { useState } from "react";
import "./ResponseFilter.css"
import API_URL from "../config";

function ResponseFilter(props) {

    const [filters, setFilters] = useState({
        uid:"all",
        date:"newestFirst",
        responseId:"all"
    })


    return (
        <div className="ResponseFilter">
            <input id="uid" placeholder="Uid / Username"
                onChange={(e)=>{
                    setFilters((prev) => ({...prev, uid:e.target.value}))
                }}
            ></input>
            <select id="time" placeholder="All" value={"newestFirst"}
                onChange={(e)=>{
                    setFilters((prev) => ({...prev, date:e.target.value}))
                }}
            >
                <option value={"newestFirst"}>Newest First</option>
                <option value={"oldestFirst"}>Oldest First</option>
            </select>
            <input id="responseId" placeholder="Response ID"
                onChange={(e)=>{
                    setFilters((prev) => ({...prev, responseId:e.target.value}))
                }}
            ></input>
            <button
                onClick={ async (e) => {
                    e.preventDefault();
                    const params = new URLSearchParams(filters);
                    const res = await fetch(`${API_URL}/get-responses/${params}`);
                    const data = await res.json();
                    props.setResponses(data);
                }}
            >Apply</button>
        </div>
    )
}

export default ResponseFilter;