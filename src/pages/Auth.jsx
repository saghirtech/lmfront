
import React, { useState } from "react";
import { Loader2, GraduationCap, BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import {
    useLoginUserMutation,
    useRegisterUserMutation
} from "../featured/api/authApi";

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);

    const [signup, setSignup] = useState({
        name: "",
        email: "",
        password: "",
        role: "student"
    });

    const [login, setLogin] = useState({
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    const [registerUser, { isLoading: registerLoading }] =
        useRegisterUserMutation();

    const [loginUser, { isLoading: loginLoading }] =
        useLoginUserMutation();

    const loading = registerLoading || loginLoading;

    const handleChange = (e, type) => {
        const { name, value } = e.target;

        if (type === "signup") {
            setSignup({ ...signup, [name]: value });
        } else {
            setLogin({ ...login, [name]: value });
        }
    };

    const redirectUser = (user) => {
        const role = user?.role;

        if (role === "student") {
            navigate("/student-dashboard", { replace: true });
        } else if (role === "teacher" || role === "admin") {
            navigate("/teacher-dashboard", { replace: true });
        } else {
            toast.error("User role not found. Please login again.");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            let response;

            if (isLogin) {
                response = await loginUser({
                    ...login,
                    email: login.email.trim().toLowerCase()
                }).unwrap();

                toast.success("Login successful!");
            } else {
                if (signup.password.length < 6) {
                    return toast.error(
                        "Password must be at least 6 characters"
                    );
                }

                response = await registerUser({
                    ...signup,
                    name: signup.name.trim(),
                    email: signup.email.trim().toLowerCase()
                }).unwrap();

                toast.success("Signup successful!");
            }

            const user =
                response?.user ||
                response?.data?.user ||
                response?.data ||
                response;

            redirectUser(user);

        } catch (error) {
            toast.error(
                error?.data?.message || "Something went wrong"
            );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-950 px-4 py-8">
            <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 sm:p-8">

                <div className="text-center mb-6">
                    <div className="mx-auto w-14 h-14 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                        <GraduationCap className="text-green-600" size={30} />
                    </div>

                    <h1 className="text-2xl font-bold mt-3 dark:text-white">
                        Welcome to E-Learning
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Learn and teach with us
                    </p>
                </div>

                <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1 mb-6">
                    <button
                        type="button"
                        disabled={loading}
                        onClick={() => setIsLogin(true)}
                        className={`w-1/2 py-2 rounded-md font-semibold transition ${isLogin
                                ? "bg-green-600 text-white"
                                : "text-gray-600 dark:text-gray-300"
                            }`}
                    >
                        Login
                    </button>

                    <button
                        type="button"
                        disabled={loading}
                        onClick={() => setIsLogin(false)}
                        className={`w-1/2 py-2 rounded-md font-semibold transition ${!isLogin
                                ? "bg-green-600 text-white"
                                : "text-gray-600 dark:text-gray-300"
                            }`}
                    >
                        Sign Up
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">

                    {!isLogin && (
                        <>
                            <input
                                name="name"
                                placeholder="Full Name"
                                value={signup.name}
                                onChange={(e) => handleChange(e, "signup")}
                                required
                                className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                            />

                            <div>
                                <label className="text-sm font-semibold dark:text-white">
                                    Select Account Type
                                </label>

                                <div className="grid grid-cols-2 gap-3 mt-2">
                                    <button
                                        type="button"
                                        disabled={loading}
                                        onClick={() =>
                                            setSignup({
                                                ...signup,
                                                role: "student"
                                            })
                                        }
                                        className={`p-3 rounded-lg border flex flex-col items-center gap-2 ${signup.role === "student"
                                                ? "border-green-600 bg-green-50 dark:bg-green-950"
                                                : "dark:border-gray-700"
                                            }`}
                                    >
                                        <GraduationCap className="text-green-600" />
                                        <span className="text-sm font-semibold dark:text-white">
                                            Student
                                        </span>
                                    </button>

                                    <button
                                        type="button"
                                        disabled={loading}
                                        onClick={() =>
                                            setSignup({
                                                ...signup,
                                                role: "teacher"
                                            })
                                        }
                                        className={`p-3 rounded-lg border flex flex-col items-center gap-2 ${signup.role === "teacher"
                                                ? "border-green-600 bg-green-50 dark:bg-green-950"
                                                : "dark:border-gray-700"
                                            }`}
                                    >
                                        <BookOpen className="text-green-600" />
                                        <span className="text-sm font-semibold dark:text-white">
                                            Teacher
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </>
                    )}

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={isLogin ? login.email : signup.email}
                        onChange={(e) =>
                            handleChange(e, isLogin ? "login" : "signup")
                        }
                        required
                        className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={isLogin ? login.password : signup.password}
                        onChange={(e) =>
                            handleChange(e, isLogin ? "login" : "signup")
                        }
                        required
                        className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                    />

                    <button
                        disabled={loading}
                        type="submit"
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold p-3 rounded-lg flex justify-center items-center gap-2 transition disabled:opacity-60"
                    >
                        {loading ? (
                            <Loader2 className="animate-spin" />
                        ) : (
                            isLogin ? "Login" : "Create Account"
                        )}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
                    {isLogin ? "Not a member?" : "Already have an account?"}

                    <button
                        type="button"
                        className="text-green-600 font-bold ml-2"
                        disabled={loading}
                        onClick={() => setIsLogin(!isLogin)}
                    >
                        {isLogin ? "Sign Up" : "Login"}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default Auth;
