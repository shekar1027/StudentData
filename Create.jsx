import React, { useRef } from "react";
import { useState } from "react";
import "./Create.css";
import axios from "axios";

function Create()
{
    const [id,setId] = useState();
    const [name,setName] = useState();
    const [dept,setDept] = useState();
    const h1ref = useRef();
    function handler(e) {
        e.preventDefault();

        var formData = { _id: id, name: name, dept: dept };

        axios.post("http://localhost:3000/faculty/save", formData)
            .then(res => {
                h1ref.current.innerHTML = res.status + " - User Added Successfully";
            })
            .catch(err => console.log(err));
    }
    return(
        <div>
            <h1 ref={h1ref}>Create User</h1>
            <form onSubmit={handler}>
                <label htmlFor="">Id:</label>
                <input type="text" value={id} onChange={e=>setId(e.target.value)}/>
                <label htmlFor="">Name:</label>
                <input type="text" value={name} onChange={e=>setName(e.target.value)}/>
                <label htmlFor="">Department:</label>
                <input type="text" value={dept} onChange={e=>setDept(e.target.value)}/>
                <input type="submit" value="Post"/>
            </form>
        </div>
    );
}

export default Create;