
import { School } from 'lucide-react';
import DarkMode from '@/DarkMode';
import React from 'react';
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useSelector } from "react-redux";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from './ui/dropdown-menu';

import { Button } from './ui/button';

import {
    Avatar,
    AvatarBadge,
    AvatarFallback,
    AvatarImage,
} from './ui/avatar';

import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from './ui/sheet';

import { useLogoutUserMutation } from '@/featured/api/authApi';

const MobileNavbar = ({ handleLogout, isLoading, user }) => {
    const role = "instructor";

    return (
        <div className="flex md:hidden justify-between items-center h-full">
            <div className="flex items-center gap-2">
                <School size={26} />
                <span className="font-extrabold text-xl">E-Learning</span>
            </div>

            <div className="flex items-center gap-3">
                <DarkMode />

                <Sheet>
                    <SheetTrigger
                        render={
                            <button
                                type="button"
                                aria-label="Open profile sheet"
                                className="rounded-full outline-none cursor-pointer"
                            >
                                <Avatar>
                                    <AvatarImage src={user?.photoUrl || "https://github.com/shadcn.png"} />
                                    <AvatarFallback>
                                        {user?.name?.charAt(0)?.toUpperCase() || "U"}
                                    </AvatarFallback>
                                    <AvatarBadge className="bg-green-600 dark:bg-green-800" />
                                </Avatar>
                            </button>
                        }
                    />

                    <SheetContent>
                        <SheetHeader>
                            <SheetTitle>E-learning</SheetTitle>
                            <SheetDescription>
                                Welcome to E-learning.
                            </SheetDescription>
                        </SheetHeader>

                        <div className="grid flex-1 auto-rows-min px-4">
                            <nav className='grid gap-3'>
                                <span>
                                    <Link to="/my-learning">My learning</Link>
                                </span>

                                <span>
                                    <Link to="/profile">Edit profile</Link>
                                </span>

                                <Button
                                    variant="ghost"
                                    className="justify-start px-0"
                                    onClick={handleLogout}
                                    disabled={isLoading}
                                >
                                    {isLoading ? "Logging out..." : "Log out"}
                                </Button>
                            </nav>

                            {role === "instructor" && (
                                <SheetFooter>
                                    <Button type="button">Dashboard</Button>
                                </SheetFooter>
                            )}
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </div>
    );
};

const Navbar = () => {
    const navigate = useNavigate();
    const user = useSelector((state) => state.auth.user);

    const [logoutUser, { isLoading }] = useLogoutUserMutation();

    const handleLogout = async () => {
        try {
            await logoutUser().unwrap();

            toast.success("Logged out successfully");
            navigate("/auth", { replace: true });

        } catch (error) {
            console.error("Logout error:", error);
            toast.error(error?.data?.message || "Logout failed");
        }
    };

    return (
        <header className="h-16 dark:bg-[#0A0A0A] bg-white border-b dark:border-b-gray-800 border-b-gray-200 fixed top-0 left-0 right-0 duration-300 z-10 px-4">

            {/* Desktop */}
            <div className="max-w-7xl mx-auto hidden md:flex justify-between items-center gap-10 h-full">
                <div className="flex items-center gap-2">
                    <School size={30} />
                    <h1 className="hidden md:block font-extrabold text-2xl">
                        E-Learning
                    </h1>
                </div>

                <div className="flex items-center gap-8">
                    {user ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger className="outline-none cursor-pointer">
                                <Avatar>
                                    <AvatarImage src={user.photoUrl || "https://github.com/shadcn.png"} />
                                    <AvatarFallback>
                                        {user.name?.charAt(0)?.toUpperCase() || "U"}
                                    </AvatarFallback>
                                    <AvatarBadge className="bg-green-600 dark:bg-green-800" />
                                </Avatar>
                            </DropdownMenuTrigger>

                            <DropdownMenuContent className="w-40" align="end">
                                <DropdownMenuGroup>
                                    <DropdownMenuLabel>
                                        My Account
                                    </DropdownMenuLabel>

                                    <DropdownMenuItem asChild>
                                        <Link to="/my-learning">My learning</Link>
                                    </DropdownMenuItem>

                                    <DropdownMenuItem asChild>
                                        <Link to="/profile">Edit Profile</Link>
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>

                                <DropdownMenuGroup>
                                    <DropdownMenuItem
                                        onSelect={handleLogout}
                                        disabled={isLoading}
                                    >
                                        {isLoading ? "Logging out..." : "Log out"}
                                    </DropdownMenuItem>

                                    <DropdownMenuItem>
                                        Dashboard
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Button
                                variant="outline"
                                onClick={() => navigate("/auth")}
                            >
                                Login
                            </Button>

                            <Button onClick={() => navigate("/auth")}>
                                Sign Up
                            </Button>
                        </div>
                    )}

                    <DarkMode />
                </div>
            </div>

            {/* Mobile */}
            <MobileNavbar
                user={user}
                handleLogout={handleLogout}
                isLoading={isLoading}
            />
        </header>
    );
};

export default Navbar;
