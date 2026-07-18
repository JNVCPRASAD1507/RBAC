import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
    const { user, logout } = useContext(AuthContext);

    return (
        <nav className="navbar">

            <h2>Project Manager</h2>

            <div className="navbar-right">

                <Link to="/">Dashboard</Link>

                <Link to="/projects">Projects</Link>

                <Link to="/tasks">Tasks</Link>

                {user ? (
                    <button onClick={logout} className="logout-btn">
                        Logout
                    </button>
                ) : (
                    <Link to="/login">
                        Login
                    </Link>
                )}

            </div>

        </nav>
    );
}

export default Navbar;