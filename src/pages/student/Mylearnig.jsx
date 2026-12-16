
import React from "react";
import { Loader2, BookOpen } from "lucide-react";
import { useGetMyEnrolledCoursesQuery } from "@/featured/api/enrollmentApi";
import Course from "./Course";

const Mylearnig = () => {
    const { data, isLoading, isError } = useGetMyEnrolledCoursesQuery();

    const enrollments = data?.enrollments || [];

    const courses = enrollments
        .filter((item) => item.course)
        .map((item) => item.course);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <Loader2 className="animate-spin h-8 w-8" />
            </div>
        );
    }

    if (isError) {
        return (
            <p className="text-center mt-24 text-red-500">
                Please login to view your courses.
            </p>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 pt-24 pb-10">
            <h1 className="font-bold text-2xl mb-6 dark:text-white">
                My Learning
            </h1>

            {courses.length === 0 ? (
                <div className="text-center py-16">
                    <BookOpen className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                    <p className="text-gray-500">
                        You haven't enrolled in any courses yet.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.map((course) => (
                        <Course key={course._id} course={course} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Mylearnig;
