import { createContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({children}) => {

    const [token, setToken] = useState(localStorage.getItem("token"))

    const login = (userToken) => {
        setToken(userToken)
        localStorage.setItem("token", userToken)
    }

    const logout = () => {
        setToken(null)
        localStorage.removeItem("token")
    }

    const isAuthenticated = !!token;

    return (
        <AuthContext.Provider value={{isAuthenticated, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext;
