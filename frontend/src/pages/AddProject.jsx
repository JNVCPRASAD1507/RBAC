import { useState } from "react";
import "../styles/forms.css";

function AddProject() {

    const [project, setProject] = useState({
        name: "",
        description: ""
    });

    const handleChange = (e) => {
        setProject({ ...project, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(project);
    };

    return (

        <div className="container">

            <h2>Add Project</h2>

            <form onSubmit={handleSubmit}>

                <input
                    name="name"
                    placeholder="Project Name"
                    onChange={handleChange}
                />

                <textarea
                    name="description"
                    placeholder="Description"
                    onChange={handleChange}
                />

                <button>Add Project</button>

            </form>

        </div>
    );
}

export default AddProject;