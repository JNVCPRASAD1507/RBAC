import "../styles/forms.css";

function Users() {

    const users = [
        {
            id: 1,
            username: "admin",
            role: "Admin"
        },
        {
            id: 2,
            username: "john",
            role: "Member"
        }
    ];

    return (

        <div className="container">

            <h2>Users</h2>

            <table>

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Username</th>
                        <th>Role</th>
                    </tr>

                </thead>

                <tbody>

                    {
                        users.map(user => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.username}</td>
                                <td>{user.role}</td>
                            </tr>
                        ))
                    }

                </tbody>

            </table>

        </div>
    );
}

export default Users;