import React from "react";
import { useState, useEffect ,useRef } from "react";
import axios from "axios";
function Search()
{
    const [id, setId] = useState(0);
    const h2ref=useRef();
    function handler(e)
    {
        e.preventDefault();
        axios.get("http://localhost:3000/faculty/"+id)
        .then((res) => {
            const d = res.data;

            h2ref.current.innerHTML =
                `ID: ${d._id} Name: ${d.name}`;
        })
        .catch(e=>console.log(e));
    }
    return(
        <div className="search">
            <h1>Search</h1>
            <form onSubmit={handler}>
                <label>Enter Id:</label>
                <input type='text' value={id}
                onChange={(e)=>setId(e.target.value)}/>
                <input type='submit' value='Submit'/>
                <h2 ref={h2ref}></h2>
            </form>
        </div>
    );
}

export default Search;