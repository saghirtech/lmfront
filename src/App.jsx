
import React from "react";
import "./App.css";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

import { MainLayout } from "./Layout/MainLayout";

import Auth from "./pages/Auth";
import HeroSection from "./pages/student/HeroSection";
import Courses from "./pages/student/Courses";
import Mylearnig from "./pages/student/Mylearnig";
import Profile from "./pages/student/Profile";
import CourseDetail from "./pages/student/CourseDetail";

import CreateCourse from "./pages/admin/CreateCourse";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import EditCourse from "./pages/teacher/EditCourse";
import CreateQuiz from "./pages/teacher/CreateQuiz";
import StudentDashboard from "./pages/student/StudentDashboard";

const appRouter = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            { index: true, element: <><HeroSection /><Courses /></> },
            { path: "auth", element: <Auth /> },
            { path: "my-learning", element: <Mylearnig /> },
            { path: "profile", element: <Profile /> },
            { path: "course-detail/:id", element: <CourseDetail /> },
            { path: "student-dashboard", element: <StudentDashboard /> },

            // TEACHER / ADMIN
            { path: "create-course", element: <CreateCourse /> },
            { path: "teacher-dashboard", element: <TeacherDashboard /> },
            { path: "edit-course/:id", element: <EditCourse /> },
            { path: "create-quiz", element: <CreateQuiz /> },
        ],
    },
]);

const App = () => (
    <main>
        <RouterProvider router={appRouter} />
    </main>
);

export default App;
