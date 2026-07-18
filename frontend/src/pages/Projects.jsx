import "../styles/projects.css";

function Projects() {

    const projects = [
        {
            id: 1,
            name: "Food Restaurant",
            description: "Foodie"
        },
        {
            id: 2,
            name: "Mobile Application",
            description: "PWA App"
        }
    ];

    return (

        <div className="projects">

            <h2>Projects</h2>

            <table>

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Description</th>
                    </tr>

                </thead>

                <tbody>

                    {
                        projects.map(project => (
                            <tr key={project.id}>
                                <td>{project.id}</td>
                                <td>{project.name}</td>
                                <td>{project.description}</td>
                            </tr>
                        ))
                    }

                </tbody>

            </table>

        </div>
    );
}

export default Projects;