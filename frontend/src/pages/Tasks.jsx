import "../styles/tasks.css";
import { Link } from "react-router-dom";

function Tasks() {

    const tasks = [
        {
            id: 1,
            title: "Login Page",
            status: "Pending"
        },
        {
            id: 2,
            title: "Dashboard",
            status: "Completed"
        }
    ];

    return (

        <div className="tasks">
            <h2>Tasks</h2>
            <table>
                <thead>
                    <tr>
    <th>ID</th>
    <th>Task</th>
    <th>Status</th>
    <th>Action</th>
</tr>

                </thead>
                <tbody>
                    {
                        tasks.map(task => (
                            <tr key={task.id}>
                                <td>{task.id}</td>
                                <td>{task.title}</td>
                                <td>{task.status}</td>
                                <td>
                                    <Link to={`/tasks/edit/${task.id}`}>
                                    <button className="edit-btn">
                                        Edit
                                    </button>
                                    </Link>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
}

export default Tasks;