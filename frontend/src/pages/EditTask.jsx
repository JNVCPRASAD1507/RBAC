import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";
import "../styles/editTask.css";

function EditTask() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [task, setTask] = useState({
        title: "",
        description: "",
        status: "",
        assigned_to: ""
    });

    useEffect(() => {
        fetchTask();
    }, []);

    const fetchTask = async () => {
        try {
            const res = await API.get(`/tasks/${id}`);

            setTask({
                title: res.data.title || "",
                description: res.data.description || "",
                status: res.data.status || "",
                assigned_to: res.data.assigned_to || ""
            });

        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        setTask({
            ...task,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await API.put(`/tasks/${id}`, task);

            alert("Task Updated Successfully");

            navigate("/tasks");

        } catch (err) {

            console.log(err);

            alert("Update Failed");

        }

    };

    return (

        <div className="edit-task">

            <h2>Edit Task</h2>

            <form
                className="edit-task-form"
                onSubmit={handleSubmit}
            >

                <input
                    type="text"
                    name="title"
                    value={task.title}
                    onChange={handleChange}
                    placeholder="Title"
                />

                <textarea
                    name="description"
                    rows="5"
                    value={task.description}
                    onChange={handleChange}
                    placeholder="Description"
                />

                <input
                    type="text"
                    name="status"
                    value={task.status}
                    onChange={handleChange}
                    placeholder="Status"
                />

                <input
                    type="number"
                    name="assigned_to"
                    value={task.assigned_to}
                    onChange={handleChange}
                    placeholder="Assigned User ID"
                />

                <button type="submit">
                    Update Task
                </button>

            </form>

        </div>
    );
}

export default EditTask;