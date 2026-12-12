import React from 'react'
import './App.css'
import Auth from './pages/Auth'
import HeroSection from './pages/student/HeroSection'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { MainLayout } from './Layout/MainLayout'
import Courses from './pages/student/Courses'
import Mylearnig from './pages/student/Mylearnig'
import Profile from './pages/student/Profile'


const appRouter = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: (
                    <>
                        <HeroSection />
                        {/* Courses */}
                        <Courses />
                    </>
                ),
            },
            {
                path: 'auth',
                element: <Auth />,
            },
            {
                path: 'my-learning',
                element: <Mylearnig />,
            },
            {
                path: 'profile',
                element: < Profile />,
            },


        ],
    },
])

const App = () => {
    return (
        <main>
            <RouterProvider router={appRouter} />
        </main>
    )
}

export default App