import { NavLink } from "react-router-dom";
import "../styles/sidebar.css";

function Sidebar() {
    return (
        <div className="sidebar">

            <NavLink to="/">
                Dashboard
            </NavLink>

            <NavLink to="/projects">
                Projects
            </NavLink>

            <NavLink to="/tasks">
                Tasks
            </NavLink>

            <NavLink to="/members">
                Members
            </NavLink>

            <NavLink to="/profile">
                Profile
            </NavLink>

        </div>
    );
}

export default Sidebar;