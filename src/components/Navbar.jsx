
import { School, PlusCircle, LayoutDashboard } from "lucide-react";
import DarkMode from "@/DarkMode";
import React from "react";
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
} from "./ui/dropdown-menu";

import { Button } from "./ui/button";

import {
    Avatar,
    AvatarFallback,
    AvatarImage,
    AvatarBadge,
} from "./ui/avatar";

import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "./ui/sheet";

import { useLogoutUserMutation } from "@/featured/api/authApi";

const MobileNavbar = ({ handleLogout, isLoading, user }) => {
    const canCreateCourse = ["admin", "teacher"].includes(user?.role);

    return (
        <div className="flex md:hidden justify-between items-center h-full">
            <Link to="/" className="flex items-center gap-2">
                <School size={26} />
                <span className="font-extrabold text-xl">E-Learning</span>
            </Link>

            <div className="flex items-center gap-3">
                <DarkMode />

                {user && (
                    <Sheet>
                        <SheetTrigger
                            render={
                                <button
                                    type="button"
                                    aria-label="Open profile sheet"
                                    className="rounded-full outline-none cursor-pointer"
                                >
                                    <Avatar>
                                        <AvatarImage src={user?.photoUrl || ""} />
                                        <AvatarFallback>
                                            {user?.name?.charAt(0)?.toUpperCase() || "U"}
                                        </AvatarFallback>
                                        <AvatarBadge className="bg-green-600" />
                                    </Avatar>
                                </button>
                            }
                        />

                        <SheetContent>
                            <SheetHeader>
                                <SheetTitle>E-Learning</SheetTitle>
                                <SheetDescription>
                                    Welcome, {user?.name}
                                </SheetDescription>
                            </SheetHeader>

                            <div className="px-4 py-4">
                                <nav className="grid gap-4">
                                    <Link to="/my-learning">My Learning</Link>
                                    <Link to="/profile">Edit Profile</Link>

                                    {canCreateCourse && (
                                        <>
                                            <Link
                                                to="/create-course"
                                                className="flex items-center gap-2 text-blue-600 font-semibold"
                                            >
                                                <PlusCircle size={18} />
                                                Create Course
                                            </Link>

                                            <Link
                                                to="/teacher-dashboard"
                                                className="flex items-center gap-2 font-semibold"
                                            >
                                                <LayoutDashboard size={18} />
                                                Teacher Dashboard
                                            </Link>
                                        </>
                                    )}

                                    <Button
                                        variant="ghost"
                                        className="justify-start px-0"
                                        onClick={handleLogout}
                                        disabled={isLoading}
                                    >
                                        {isLoading ? "Logging out..." : "Log out"}
                                    </Button>
                                </nav>
                            </div>
                        </SheetContent>
                    </Sheet>
                )}

                {!user && (
                    <Button size="sm" onClick={() => window.location.assign("/auth")}>
                        Login
                    </Button>
                )}
            </div>
        </div>
    );
};

const Navbar = () => {
    const navigate = useNavigate();
    const user = useSelector((state) => state.auth.user);

    const canCreateCourse = ["admin", "teacher"].includes(user?.role);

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
        <header className="h-16 bg-white dark:bg-[#0A0A0A] border-b dark:border-gray-800 border-gray-200 fixed top-0 left-0 right-0 z-50 px-4">

            {/* Desktop Navbar */}
            <div className="max-w-7xl mx-auto hidden md:flex justify-between items-center h-full">

                <Link to="/" className="flex items-center gap-2">
                    <School size={30} />
                    <h1 className="font-extrabold text-2xl">
                        E-Learning
                    </h1>
                </Link>

                <div className="flex items-center gap-4">
                    {user ? (
                        <>
                            {canCreateCourse && (
                                <>
                                    <Button
                                        variant="outline"
                                        onClick={() => navigate("/teacher-dashboard")}
                                        className="gap-2"
                                    >
                                        <LayoutDashboard size={18} />
                                        Dashboard
                                    </Button>

                                    <Button
                                        onClick={() => navigate("/create-course")}
                                        className="gap-2"
                                    >
                                        <PlusCircle size={18} />
                                        Create Course
                                    </Button>
                                </>
                            )}

                            <DropdownMenu>
                                <DropdownMenuTrigger className="outline-none cursor-pointer">
                                    <Avatar>
                                        <AvatarImage src={user.photoUrl || ""} />
                                        <AvatarFallback>
                                            {user.name?.charAt(0)?.toUpperCase() || "U"}
                                        </AvatarFallback>
                                        <AvatarBadge className="bg-green-600" />
                                    </Avatar>
                                </DropdownMenuTrigger>

                                <DropdownMenuContent className="w-48" align="end">
                                    <DropdownMenuGroup>
                                        <DropdownMenuLabel>
                                            My Account
                                        </DropdownMenuLabel>

                                        <DropdownMenuItem asChild>
                                            <Link to="/my-learning">My Learning</Link>
                                        </DropdownMenuItem>

                                        <DropdownMenuItem asChild>
                                            <Link to="/profile">Edit Profile</Link>
                                        </DropdownMenuItem>

                                        {canCreateCourse && (
                                            <>
                                                <DropdownMenuItem asChild>
                                                    <Link to="/teacher-dashboard">
                                                        Dashboard
                                                    </Link>
                                                </DropdownMenuItem>

                                                <DropdownMenuItem asChild>
                                                    <Link to="/create-course">
                                                        Create Course
                                                    </Link>
                                                </DropdownMenuItem>
                                            </>
                                        )}
                                    </DropdownMenuGroup>

                                    <DropdownMenuItem
                                        onSelect={handleLogout}
                                        disabled={isLoading}
                                    >
                                        {isLoading ? "Logging out..." : "Log out"}
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </>
                    ) : (
                        <div className="flex items-center gap-3">


                            <Button onClick={() => navigate("/auth")}>
                                Sign Up
                            </Button>
                        </div>
                    )}

                    <DarkMode />
                </div>
            </div>

            {/* Mobile Navbar */}
            <MobileNavbar
                user={user}
                handleLogout={handleLogout}
                isLoading={isLoading}
            />
        </header>
    );
};

export default Navbar;
