import { Navigate } from 'react-router-dom'

function ProtectedRoute({children}) {

    const sudahLogin = localStorage.getItem("login");

    if (sudahLogin !== "true") {
        return <Navigate to="/login" />
    }

    return children
}

export default ProtectedRoute