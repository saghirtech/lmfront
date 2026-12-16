
import React from "react";
import { useNavigate } from "react-router-dom";
import {
    BookOpen,
    Users,
    GraduationCap,
    Plus,
    Pencil,
    Trash2,
    Loader2,
    ClipboardList
} from "lucide-react";

import {
    useGetTeacherDashboardQuery,
    useDeleteCourseMutation
} from "@/featured/api/courseApi";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const TeacherDashboard = () => {
    const navigate = useNavigate();

    const { data, isLoading, isError } = useGetTeacherDashboardQuery();
    const [deleteCourse, { isLoading: isDeleting }] =
        useDeleteCourseMutation();

    const stats = data?.stats || {};
    const courses = data?.courses || [];

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this course?"
        );

        if (!confirmDelete) return;

        try {
            await deleteCourse(id).unwrap();
            toast.success("Course deleted successfully");
        } catch (error) {
            toast.error(error?.data?.message || "Failed to delete course");
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex justify-center items-center">
                <Loader2 className="animate-spin h-8 w-8 text-blue-600" />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="min-h-screen flex flex-col justify-center items-center gap-3">
                <p className="text-red-500">Failed to load dashboard.</p>
                <Button onClick={() => window.location.reload()}>
                    Try Again
                </Button>
            </div>
        );
    }

    const statCards = [
        {
            title: "Total Courses",
            value: stats.totalCourses || 0,
            icon: BookOpen,
            color: "bg-blue-100 text-blue-600"
        },
        {
            title: "Total Students",
            value: stats.totalStudents || 0,
            icon: Users,
            color: "bg-green-100 text-green-600"
        },
        {
            title: "Enrollments",
            value: stats.totalEnrollments || 0,
            icon: GraduationCap,
            color: "bg-purple-100 text-purple-600"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 px-3 sm:px-6 py-6">
            <div className="max-w-6xl mx-auto space-y-6">

                {/* Header */}
                <div className="flex flex-wrap justify-between items-center gap-3">
                    <div>
                        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                            Teacher Dashboard
                        </h1>
                        <p className="text-xs sm:text-sm text-gray-500 mt-1">
                            Manage your courses, quizzes and students
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button
                            onClick={() => navigate("/create-course")}
                            className="h-9 text-xs sm:text-sm"
                        >
                            <Plus className="w-4 h-4 mr-1" />
                            Create Course
                        </Button>

                        <Button
                            onClick={() => navigate("/create-quiz")}
                            className="h-9 text-xs sm:text-sm bg-purple-600 hover:bg-purple-700"
                        >
                            <ClipboardList className="w-4 h-4 mr-1" />
                            Create Quiz
                        </Button>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {statCards.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <Card key={stat.title} className="border-0 shadow-sm">
                                <CardContent className="p-4 flex items-center gap-3">
                                    <div className={`p-3 rounded-xl ${stat.color}`}>
                                        <Icon className="w-5 h-5" />
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500">
                                            {stat.title}
                                        </p>
                                        <h2 className="text-xl font-bold dark:text-white">
                                            {stat.value}
                                        </h2>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                {/* Courses */}
                <div>
                    <div className="flex justify-between items-center mb-3">
                        <h2 className="font-semibold text-base sm:text-lg dark:text-white">
                            My Courses
                        </h2>
                        <Badge variant="secondary">
                            {courses.length} Courses
                        </Badge>
                    </div>

                    {courses.length === 0 ? (
                        <Card>
                            <CardContent className="py-10 text-center">
                                <BookOpen className="w-10 h-10 mx-auto text-gray-400 mb-3" />

                                <h3 className="font-semibold dark:text-white">
                                    No courses yet
                                </h3>

                                <p className="text-sm text-gray-500 mt-1">
                                    Create your first course to get started.
                                </p>

                                <Button
                                    className="mt-4"
                                    onClick={() => navigate("/create-course")}
                                >
                                    Create Course
                                </Button>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {courses.map((course) => (
                                <Card
                                    key={course._id}
                                    className="overflow-hidden border-0 shadow-sm"
                                >
                                    <img
                                        src={
                                            course.thumbnail ||
                                            "https://placehold.co/600x300?text=Course"
                                        }
                                        alt={course.title}
                                        className="w-full h-36 object-cover"
                                    />

                                    <CardContent className="p-3 space-y-3">
                                        <div>
                                            <Badge variant="secondary">
                                                {course.category}
                                            </Badge>

                                            <h3 className="font-semibold text-sm mt-2 dark:text-white line-clamp-1">
                                                {course.title}
                                            </h3>

                                            <p className="text-xs text-gray-500 mt-1">
                                                {course.level} • {course.price === 0 ? "Free" : `Rs. ${course.price}`}
                                            </p>
                                        </div>

                                        <div className="flex gap-2">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                className="flex-1 h-8 text-xs"
                                                onClick={() =>
                                                    navigate(`/edit-course/${course._id}`)
                                                }
                                            >
                                                <Pencil className="w-3 h-3 mr-1" />
                                                Edit
                                            </Button>

                                            <Button
                                                size="sm"
                                                variant="destructive"
                                                className="flex-1 h-8 text-xs"
                                                disabled={isDeleting}
                                                onClick={() => handleDelete(course._id)}
                                            >
                                                <Trash2 className="w-3 h-3 mr-1" />
                                                Delete
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TeacherDashboard;
