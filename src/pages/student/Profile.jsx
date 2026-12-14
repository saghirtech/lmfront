
import { useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    Dialog, DialogContent, DialogHeader,
    DialogTitle, DialogDescription, DialogFooter,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, UserRound, ShieldCheck, BookOpen, Camera } from "lucide-react";
import { toast } from "sonner";
import Course from "./Course";
import { useLoadUserQuery, useUpdateUserMutation } from "@/featured/api/authApi";

const Profile = () => {
    const { data, isLoading } = useLoadUserQuery();
    const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();

    const user = data?.user;
    const courses = user?.enrolledCourses || [];

    const [name, setName] = useState("");
    const [photo, setPhoto] = useState(null);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (user) setName(user.name || "");
    }, [user]);

    const handleSaveChanges = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        if (name.trim()) formData.append("name", name.trim());
        if (photo) formData.append("profilePhoto", photo);

        try {
            const res = await updateUser(formData).unwrap();
            setPhoto(null);
            setOpen(false);
            toast.success(res?.message || "Profile updated successfully");
        } catch (error) {
            toast.error(error?.data?.message || "Failed to update profile");
            console.error(error);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex justify-center items-center">
                <Loader2 className="animate-spin h-8 w-8" />
            </div>
        );
    }

    return (
        <main className="min-h-screen px-4 sm:px-6 pt-24 pb-10">
            <div className="max-w-5xl mx-auto">

                {/* Profile Card */}
                <section className="bg-white dark:bg-gray-900 border dark:border-gray-800 rounded-2xl p-5 sm:p-8 shadow-sm">
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-7">

                        <Avatar className="h-24 w-24 sm:h-32 sm:w-32 border-4 border-gray-100 dark:border-gray-700">
                            <AvatarImage src={user?.photoUrl} alt={user?.name || "User"} />
                            <AvatarFallback className="text-2xl">
                                {user?.name?.charAt(0)?.toUpperCase() || "U"}
                            </AvatarFallback>
                        </Avatar>

                        <div className="flex-1 min-w-0 text-center sm:text-left w-full">
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                                My Profile
                            </h1>

                            <div className="mt-5 space-y-4">
                                <div className="flex items-center justify-center sm:justify-start gap-3">
                                    <UserRound className="h-5 w-5 text-blue-500 shrink-0" />
                                    <div className="text-left min-w-0">
                                        <p className="text-xs text-gray-500">Full Name</p>
                                        <p className="font-medium wrap-break-word">
                                            {user?.name}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-center sm:justify-start gap-3">
                                    <ShieldCheck className="h-5 w-5 text-blue-500 shrink-0" />
                                    <div className="text-left">
                                        <p className="text-xs text-gray-500">Role</p>
                                        <p className="font-medium capitalize">
                                            {user?.role}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Edit Dialog */}
                            <Dialog open={open} onOpenChange={setOpen}>
                                <DialogTrigger asChild>
                                    <Button className="mt-6 w-full sm:w-auto">
                                        Edit Profile
                                    </Button>
                                </DialogTrigger>

                                <DialogContent className="w-[calc(100%-20px)] sm:max-w-md rounded-2xl p-5 sm:p-6 max-h-[90dvh] overflow-y-auto">
                                    <DialogHeader>
                                        <DialogTitle className="text-xl">
                                            Edit Profile
                                        </DialogTitle>
                                        <DialogDescription>
                                            Update your profile information.
                                        </DialogDescription>
                                    </DialogHeader>

                                    <form onSubmit={handleSaveChanges}>
                                        <div className="space-y-5 py-5">

                                            <div className="space-y-2">
                                                <Label htmlFor="name">Full Name</Label>
                                                <Input
                                                    id="name"
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    placeholder="Enter your name"
                                                    className="h-11"
                                                />
                                            </div>

                                            <div className="space-y-2">
                                                <Label htmlFor="photo">Profile Photo</Label>
                                                <div className="flex items-center gap-2">
                                                    <Input
                                                        id="photo"
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={(e) => setPhoto(e.target.files?.[0] || null)}
                                                        className="h-11 min-w-0"
                                                    />
                                                    <Camera className="h-5 w-5 text-gray-400 shrink-0" />
                                                </div>
                                                {photo && (
                                                    <p className="text-xs text-green-600 break-all">
                                                        {photo.name}
                                                    </p>
                                                )}
                                            </div>

                                        </div>

                                        <DialogFooter>
                                            <Button
                                                type="submit"
                                                disabled={isUpdating}
                                                className="w-full h-11"
                                            >
                                                {isUpdating ? (
                                                    <>
                                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                        Saving...
                                                    </>
                                                ) : "Save Changes"}
                                            </Button>
                                        </DialogFooter>
                                    </form>
                                </DialogContent>
                            </Dialog>
                        </div>
                    </div>
                </section>

                {/* Courses */}
                <section className="mt-10">
                    <div className="flex items-center gap-2 mb-6">
                        <BookOpen className="h-6 w-6 text-blue-500" />
                        <h2 className="text-xl sm:text-2xl font-bold">
                            My Enrolled Courses
                        </h2>
                        <span className="text-sm text-gray-500">
                            ({courses.length})
                        </span>
                    </div>

                    {courses.length === 0 ? (
                        <div className="text-center py-12 rounded-2xl bg-gray-50 dark:bg-gray-900">
                            <BookOpen className="h-10 w-10 mx-auto mb-3 text-gray-400" />
                            <p className="text-gray-500">
                                You haven't enrolled in any courses yet.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                            {courses.map((course) => (
                                <Course key={course._id} course={course} />
                            ))}
                        </div>
                    )}
                </section>

            </div>
        </main>
    );
};

export default Profile;
