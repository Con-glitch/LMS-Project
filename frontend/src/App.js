import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useNavigate,
} from "react-router-dom";
import DashBoard from "./pages/DashBoard/Dashboard";
import Settings from "./pages/Settings/Settings";
import Messages from "./pages/Messages/Messages";
import Grades from "./pages/Grades/Grades";
import Profile from "./pages/Profile/Profile";
import Header from "./components/Header/Header";
import CourseInfo from "./pages/CourseInfo/CourseInfo";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import TeacherDashboard from "./pages/Teacher/TeacherDashboard/TeacherDashboard";
import AdminDashboard from "./pages/Admin/AdminDashboard/AdminDashboard";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import StudentRoute from "./components/PrivateRoute/StudentRoute";
import TeacherRoute from "./components/PrivateRoute/TeacherRoute";
import AdminRoute from "./components/PrivateRoute/AdminRoute";
import AdminCourseInfo from "./pages/Admin/Course/AdminCourseInfo";
import StudentInfo from "./pages/Admin/Student/StudentInfo";
import TeacherInfo from "./pages/Admin/Teacher/TeacherInfo";
import AllCourses from "./pages/All-Courses/AllCourses";
import NotFound from "./pages/404NotFoud/NotFound";
import Libray from "./pages/Library/Libray";
import Ucam from "./pages/Ucam/Ucam";
import UploadCourses from "./pages/Teacher/Course/UploadCourses";
import Section from "./Sections/Section";
import FinalQuiz from "./pages/FinalQuiz/FinalQuiz";
const Routing = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else {
      dispatch({ type: "SET__USER", payload: user });
    }
  }, [dispatch, user]);

  return (
    <Routes>
      {/* Protected Routes */}
      <Route element={<StudentRoute />}>
        <Route path="/" element={<DashBoard />} />
        <Route path="/library" element={<Libray />} />
        <Route path="/ucam" element={<Ucam />} />
        <Route path="/messages" element={<Messages />} />
      </Route>

      <Route element={<TeacherRoute />}>
        <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
        <Route path="/upload" element={<UploadCourses />} />
      </Route>

      <Route element={<AdminRoute />}>
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin/course-info" element={<AdminCourseInfo />} />
        <Route path="/admin/student-info" element={<StudentInfo />} />
        <Route path="/admin/teacher-info" element={<TeacherInfo />} />
      </Route>

      {/* General Routes */}
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/grades" element={<Grades />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/all-courses" element={<AllCourses />} />
      <Route path="/course/:courseId" element={<CourseInfo />} />
      <Route path="/course/:courseId/sections/:sectionId" element={<Section/>} />
      <Route path="/:courseId/final-quiz" element={<FinalQuiz/>} />


      {/* 404 Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <div className="App">
      <Router>
        <Header />
        <Routing />
      </Router>
    </div>
  );
}

export default App;
