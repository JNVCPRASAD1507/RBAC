import "../styles/forms.css";

function AddTask() {

    return (

        <div className="container">

            <h2>Add Task</h2>

            <form>

                <input placeholder="Task Title" />

                <textarea placeholder="Description" />

                <select>

                    <option>Pending</option>

                    <option>In Progress</option>

                    <option>Completed</option>

                </select>

                <button>Add Task</button>

            </form>

        </div>
    );
}

export default AddTask;