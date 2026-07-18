import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import AddProject from "./pages/AddProject";
import EditProject from "./pages/EditProject";
import Tasks from "./pages/Tasks";
import AddTask from "./pages/AddTask";
import EditTask from "./pages/EditTask";
import Users from "./pages/Users";
import Profile from "./pages/Profile";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <>
                <Navbar />
                <div className="app-layout">
                  <Sidebar />
                  <div className="content">
                    <Dashboard />
                  </div>
                </div>
              </>
            </PrivateRoute>
          }
        />

        <Route
          path="/projects"
          element={
            <PrivateRoute>
              <>
                <Navbar />
                <div className="app-layout">
                  <Sidebar />
                  <div className="content">
                    <Projects />
                  </div>
                </div>
              </>
            </PrivateRoute>
          }
        />

        <Route
          path="/projects/add"
          element={
            <PrivateRoute>
              <>
                <Navbar />
                <div className="app-layout">
                  <Sidebar />
                  <div className="content">
                    <AddProject />
                  </div>
                </div>
              </>
            </PrivateRoute>
          }
        />

        <Route
          path="/projects/edit/:id"
          element={
            <PrivateRoute>
              <>
                <Navbar />
                <div className="app-layout">
                  <Sidebar />
                  <div className="content">
                    <EditProject />
                  </div>
                </div>
              </>
            </PrivateRoute>
          }
        />

        <Route
          path="/tasks"
          element={
            <PrivateRoute>
              <>
                <Navbar />
                <div className="app-layout">
                  <Sidebar />
                  <div className="content">
                    <Tasks />
                  </div>
                </div>
              </>
            </PrivateRoute>
          }
        />

        <Route
          path="/tasks/add"
          element={
            <PrivateRoute>
              <>
                <Navbar />
                <div className="app-layout">
                  <Sidebar />
                  <div className="content">
                    <AddTask />
                  </div>
                </div>
              </>
            </PrivateRoute>
          }
        />

        <Route
          path="/tasks/edit/:id"
          element={
            <PrivateRoute>
              <>
                <Navbar />
                <div className="app-layout">
                  <Sidebar />
                  <div className="content">
                    <EditTask />
                  </div>
                </div>
              </>
            </PrivateRoute>
          }
        />

        <Route
          path="/users"
          element={
            <PrivateRoute>
              <>
                <Navbar />
                <div className="app-layout">
                  <Sidebar />
                  <div className="content">
                    <Users />
                  </div>
                </div>
              </>
            </PrivateRoute>
          }
        />

        {/* <Route
          path="/members"
          element={
            <PrivateRoute>
              <>
                <Navbar />
                <div className="app-layout">
                  <Sidebar />
                  <div className="content">
                    <Members />
                  </div>
                </div>
              </>
            </PrivateRoute>
          }
        /> */}

        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <>
                <Navbar />
                <div className="app-layout">
                  <Sidebar />
                  <div className="content">
                    <Profile />
                  </div>
                </div>
              </>
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
