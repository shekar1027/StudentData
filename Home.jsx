import React, { useState, useEffect } from "react";
import axios from "axios";

function Home() {
    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:3000/faculty") // your backend API
            .then((res) => {
                setData(res.data);
            })
            .catch((err) => console.log(err));
    }, []);

    return (
        <div>
            <h1>Faculty List</h1>

            {data.length === 0 ? (
                <p>No data found</p>
            ) : (
                data.map((item) => (
                    <div key={item._id}>
                        <h2>Name: {item.name}</h2>
                        <h3>Department: {item.dept}</h3>
                    </div>
                ))
            )}
        </div>
    );
}

export default Home;