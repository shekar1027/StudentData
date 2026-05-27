import React from "react";
import {Link} from "react-router-dom";
import './Navbar.css';
function Navbar(){
return(
<div className="main">
    <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/Search\\">Search</Link></li>
        <li><Link to="/create\\">Create</Link></li>
        <li><Link to="/update">Update</Link></li>
        <li><Link to="/delete">Delete</Link></li>
    </ul>
</div>

)
}
export default Navbar;