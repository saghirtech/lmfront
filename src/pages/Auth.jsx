import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useLoginUserMutation, useRegisterUserMutation } from '../featured/api/authApi';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const Auth = () => {
    const [islogin, setislogin] = useState(true);

    const [signupInput, setsingupInput] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [loginInput, setloginInput] = useState({
        email: "",
        password: ""
    });

    const [registerUser, { data: registerData, error: registerError, isLoading: registerLoading, isSuccess: registerSuccess }] =
        useRegisterUserMutation();

    const [loginUser, { data: loginData, error: logingError, isLoading: logingIsLoading, isSuccess: loginIsSuccess }] =
        useLoginUserMutation();

    const navigate = useNavigate();


    const changeHandler = (e, type) => {
        const { name, value } = e.target;
        if (type === "signUp") {
            setsingupInput({ ...signupInput, [name]: value });
        } else {
            setloginInput({ ...loginInput, [name]: value });
        }
    };

    // Email format check karne ka function
    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email.trim());
    };

    const handleFormSubmit = async (e, type) => {
        e.preventDefault();

        if (type === "signUp") {
            if (!signupInput.name.trim()) {
                return toast.error("Full Name likhna zaroori hai");
            }
            if (!isValidEmail(signupInput.email)) {
                return toast.error("Sahi email address likhein (e.g. name@gmail.com)");
            }
            if (signupInput.password.length < 6) {
                return toast.error("Password kam az kam 6 characters ka hona chahiye");
            }
            await registerUser({
                ...signupInput,
                email: signupInput.email.trim().toLowerCase()
            });
        } else {
            if (!isValidEmail(loginInput.email)) {
                return toast.error("Sahi email address likhein");
            }
            if (!loginInput.password) {
                return toast.error("Password likhein");
            }
            await loginUser({
                ...loginInput,
                email: loginInput.email.trim().toLowerCase()
            });
        }
    };

    useEffect(() => {
        if (registerSuccess && registerData) {
            toast.success(registerData.message || "Signup successfully");
            setsingupInput({ name: "", email: "", password: "" });
        }

        if (registerError) {
            toast.error(registerError?.data?.message || "Signup failed");
        }

        if (logingError) {
            toast.error(logingError?.data?.message || "Login failed");
        }

        if (loginIsSuccess && loginData) {
            toast.success(loginData.message || "Login successfully");

        }
    }, [
        registerSuccess,
        loginIsSuccess,
        loginData,
        registerData,
        logingError,
        registerError
    ]);

    return (
        <div className=' flex justify-center items-center h-screen'>
            <div className='form-container'>
                <div className='pb-6'>
                    <button
                        type="button"
                        className={islogin ? 'active' : ""}
                        onClick={() => setislogin(true)}
                    >
                        login
                    </button>

                    <button
                        type="button"
                        className={!islogin ? 'active' : ""}
                        onClick={() => setislogin(false)}
                    >
                        signUp
                    </button>
                </div>

                {islogin ? (
                    <>
                        <form className='form' onSubmit={(e) => handleFormSubmit(e, "login")}>
                            <input
                                type="email"
                                name='email'
                                required
                                value={loginInput.email}
                                onChange={(e) => changeHandler(e, "login")}
                                placeholder='Email'
                            />

                            <input
                                type="password"
                                name='password'
                                required
                                value={loginInput.password}
                                onChange={(e) => changeHandler(e, "login")}
                                placeholder='Password'
                            />

                            <a className='forget text-blue-600' href="#">forget password?</a>
                            <button
                                disabled={logingIsLoading}
                                className='bg-green-600 text-white text-1x rounded-2xl'
                                type='submit'
                            >
                                {logingIsLoading ? (
                                    <><Loader2 className='mr-2 h-4 w-4 animate-spin' />please wait</>
                                ) : "login"}
                            </button>
                        </form>
                        <p className='flex justify-center items-center mb-6 mt-10'>
                            Not a member?{' '}
                            <a
                                className='text-blue-600 font-bold'
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setislogin(false);
                                }}
                            >
                                signUp Now
                            </a>
                        </p>
                    </>
                ) : (
                    <>
                        <form className='form' onSubmit={(e) => handleFormSubmit(e, "signUp")}>
                            <input
                                type="text"
                                name='name'
                                required
                                value={signupInput.name}
                                onChange={(e) => changeHandler(e, "signUp")}
                                placeholder='Full Name'
                            />

                            <input
                                type="email"
                                name='email'
                                required
                                value={signupInput.email}
                                onChange={(e) => changeHandler(e, "signUp")}
                                placeholder='Email'
                            />

                            <input
                                type="password"
                                name='password'
                                required
                                value={signupInput.password}
                                onChange={(e) => changeHandler(e, "signUp")}
                                placeholder='Password'
                            />

                            <button
                                disabled={registerLoading}
                                className='bg-green-600 text-1x text-white rounded-2xl'
                                type='submit'
                            >
                                {registerLoading ? (
                                    <><Loader2 className='mr-2 h-4 w-4 animate-spin' />please wait</>
                                ) : "signUp"}
                            </button>
                        </form>
                        <p className='flex justify-center items-center mb-6 mt-10'>
                            If already account?{' '}
                            <a
                                className='text-blue-600 font-bold outline-none'
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setislogin(true);
                                }}
                            >
                                login Now
                            </a>
                        </p>
                    </>
                )}
            </div>
        </div>
    );
};

export default Auth;