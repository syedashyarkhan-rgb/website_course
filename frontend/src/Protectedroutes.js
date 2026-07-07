import { Outlet, Navigate } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "./AuthContext";

const ProtectedRoutes = () => {

    const {isAuthenticated} = useContext(AuthContext)

    return isAuthenticated ? <Outlet /> : <Navigate to="/mlogin" />
}

export default ProtectedRoutes;