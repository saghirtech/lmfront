import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Course from './Course';
import { useLoadUserQuery } from '@/featured/api/authApi';

const enrolledCourses = [1, 2, 3];

const Profile = () => {
    const { data, isLoading, isError } = useLoadUserQuery();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchedUser = data?.user ?? data;
        if (fetchedUser) {
            setUser(fetchedUser);
        }
    }, [data]);

    const handleProfileUpdate = async (updatedData) => {
        // Replace with your real mutation / fetch / axios call using FormData
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setUser((prev) => ({
            ...prev,
            name: updatedData.name,
            email: updatedData.email ?? prev.email,
            avatar: updatedData.avatar || prev.avatar,
        }));
    };

    if (isLoading) {
        return (
            <div className="my-24 max-w-4xl mx-auto px-8 flex items-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Loading profile...</span>
            </div>
        );
    }

    if (isError || !user) {
        return (
            <div className="my-24 max-w-4xl mx-auto px-8">
                <p className="text-sm text-gray-500">Unable to load profile data.</p>
            </div>
        );
    }

    const initials = (user.name || 'MS')
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

    return (
        <div className="my-24 max-w-4xl mx-auto px-8">
            <h1 className="font-bold text-2xl text-center md:text-left">Profile</h1>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 my-5">
                <div className="flex flex-col items-center">
                    <Avatar className="h-24 w-24 md:h-32 md:w-32">
                        <AvatarImage src={user.avatar || ''} alt={user.name || 'User'} />
                        <AvatarFallback>{initials}</AvatarFallback>
                        <AvatarBadge className="bg-green-600 dark:bg-green-800" />
                    </Avatar>
                </div>

                <div>
                    <div className="mb-2">
                        <h2 className="font-semibold text-gray-900 dark:text-gray-100">
                            Name:
                            <span className="font-normal text-gray-700 dark:text-gray-300 ml-2">
                                {user.name}
                            </span>
                        </h2>
                    </div>

                    <div className="mb-2">
                        <h2 className="font-semibold text-gray-900 dark:text-gray-100">
                            Email:
                            <span className="font-normal text-gray-700 dark:text-gray-300 ml-2">
                                {user.email}
                            </span>
                        </h2>
                    </div>

                    <div className="mb-4">
                        <h2 className="font-semibold text-gray-900 dark:text-gray-100">
                            Role:
                            <span className="font-normal text-gray-700 dark:text-gray-300 ml-2">
                                {user.role}
                            </span>
                        </h2>
                    </div>

                    <DialogDemo
                        key={user._id || user.id || user.email}
                        user={user}
                        onSave={handleProfileUpdate}
                    />
                </div>
            </div>

            {/* Enrolled Courses Section */}
            <div className="mt-10 border-t pt-6">
                <h2 className="font-bold text-xl mb-4">Enrolled Courses</h2>

                {enrolledCourses.length === 0 ? (
                    <p className="text-sm text-gray-500 border rounded-lg p-5">
                        Abhi koi course enrolled nahi hai.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {enrolledCourses.map((course, idx) => (
                            <Course key={idx} course={course} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;

export function DialogDemo({ user, onSave }) {
    const [open, setOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [name, setName] = useState(user?.name || '');
    const [photoFile, setPhotoFile] = useState(null);

    const handleOpenChange = (nextOpen) => {
        setOpen(nextOpen);
        if (nextOpen) {
            setName(user?.name || '');
            setPhotoFile(null);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const avatarPreview = photoFile ? URL.createObjectURL(photoFile) : user?.avatar;
            await onSave({ name, photoFile, avatar: avatarPreview });
            setOpen(false);
        } catch (error) {
            console.error('Profile update failed:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <Button variant="outline">Edit Profile</Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-sm">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <DialogHeader>
                        <DialogTitle>Edit profile</DialogTitle>
                        <DialogDescription>
                            Make changes to your profile here. Click save when you&apos;re done.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                name="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                disabled={isLoading}
                                className="col-span-3"
                            />
                        </div>

                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="photo">Photo</Label>
                            <Input
                                id="photo"
                                name="photo"
                                type="file"
                                accept="image/*"
                                disabled={isLoading}
                                onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                                className="col-span-3"
                            />
                        </div>
                    </div>

                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type="button" variant="outline" disabled={isLoading}>
                                Cancel
                            </Button>
                        </DialogClose>

                        <Button type="submit" disabled={isLoading}>
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                'Save changes'
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}