import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "./AuthContext";

export default function Dashboard()
{
    const navigate = useNavigate()
    const {logout} = useContext(AuthContext)

    const handleLogout = () => {
        logout()
        navigate("/mlogin")
    }

    return (
        <>
            <h2> Welcome to User Dashboard Page</h2>
            <Link to={"/test"}>TEST</Link>
            <button onClick={handleLogout}>Logout</button>




  
        </>
    );
}