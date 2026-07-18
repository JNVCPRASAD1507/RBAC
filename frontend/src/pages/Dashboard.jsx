import "../styles/dashboard.css";

function Dashboard() {
    return (
        <div className="dashboard">
            <h1>Dashboard</h1>

            <p>Welcome to Project Management System</p>

            <div className="dashboard-cards">

                <div className="dashboard-card">
                    <h3>Total Projects</h3>
                    <p>10</p>
                </div>

                <div className="dashboard-card">
                    <h3>Total Tasks</h3>
                    <p>35</p>
                </div>

                <div className="dashboard-card">
                    <h3>Completed</h3>
                    <p>18</p>
                </div>

            </div>
        </div>
    );
}

export default Dashboard;