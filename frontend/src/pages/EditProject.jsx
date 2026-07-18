import "../styles/forms.css";

function EditProject() {

    return (

        <div className="container">

            <h2>Edit Project</h2>

            <form>

                <input defaultValue="Website" />

                <textarea defaultValue="Company Website" />

                <button>Update</button>

            </form>

        </div>
    );
}

export default EditProject;