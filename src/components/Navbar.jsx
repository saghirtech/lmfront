import { School } from 'lucide-react';
import DarkMode from '@/DarkMode';
import React from 'react';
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

const Navbar = () => {
    const user = false;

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

                {/* User icon and dark mode icon */}
                <div className="flex items-center gap-8">
                    {user ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger className="outline-none cursor-pointer">
                                <Avatar>
                                    <AvatarImage
                                        src="https://github.com/shadcn.png"
                                        alt="@shadcn"
                                    />
                                    <AvatarFallback>CN</AvatarFallback>
                                    <AvatarBadge className="bg-green-600 dark:bg-green-800" />
                                </Avatar>
                            </DropdownMenuTrigger>

                            <DropdownMenuContent className="w-40" align="end">
                                <DropdownMenuGroup>
                                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                                    <DropdownMenuItem>My learning</DropdownMenuItem>
                                    <DropdownMenuItem>Edit profile</DropdownMenuItem>
                                </DropdownMenuGroup>

                                <DropdownMenuGroup>
                                    <DropdownMenuItem>Log out</DropdownMenuItem>
                                    <DropdownMenuItem>Dashboard</DropdownMenuItem>
                                </DropdownMenuGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <div className="flex items-center  gap-4">

                            <Button variant="outline">Login</Button>
                            <Button>Sign Up</Button>


                        </div>
                    )}
                    <DarkMode />
                </div>
                {/* mobile ke lia */}
            </div>
        </header>
    );
};

export default Navbar;