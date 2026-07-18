import { Navigate } from "react-router-dom";
import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function PrivateRoute({ children }) {
    const { token, loading } = useContext(AuthContext);

    if (loading) {
        return <h2>Loading...</h2>;
    }

    return token ? children : <Navigate to="/" replace />;
}

export default PrivateRoute;