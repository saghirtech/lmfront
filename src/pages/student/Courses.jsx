
import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Course from "./Course";
import { useGetPublishedCoursesQuery } from "@/featured/api/courseApi";
import { useSearchParams } from "react-router-dom";

function CourseCardSkeleton() {
    return (
        <div className="rounded-lg border overflow-hidden shadow-sm">
            <Skeleton className="h-28 w-full" />
            <div className="p-2 space-y-2">
                <Skeleton className="h-3 w-3/4" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-6 w-16" />
            </div>
        </div>
    );
}

const Courses = () => {
    const { data, isLoading, isError } = useGetPublishedCoursesQuery();

    const [searchParams, setSearchParams] = useSearchParams();

    const search = searchParams.get("search") || "";

    const courses = data?.courses || [];

    // Search Courses
    const filteredCourses = courses.filter((course) => {
        const query = search.toLowerCase().trim();

        return (
            course.title?.toLowerCase().includes(query) ||
            course.subtitle?.toLowerCase().includes(query) ||
            course.category?.toLowerCase().includes(query) ||
            course.creator?.name?.toLowerCase().includes(query)
        );
    });

    const clearSearch = () => {
        setSearchParams({});
    };

    return (
        <section
            id="courses"
            className="bg-gray-50 dark:bg-gray-900 min-h-screen py-5"
        >
            <div className="max-w-7xl mx-auto px-3 sm:px-5">

                {/* Heading */}
                <div className="text-center mb-5">
                    <h2 className="text-lg font-bold dark:text-white">
                        Our Courses
                    </h2>

                    <p className="text-xs text-gray-500 mt-1">
                        Explore and improve your skills
                    </p>
                </div>

                {/* Search Result */}
                {search && !isLoading && (
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-xs text-gray-500">
                            Results for: <span className="font-semibold text-blue-600">{search}</span>
                        </p>

                        <button
                            onClick={clearSearch}
                            className="text-xs text-red-500 hover:underline"
                        >
                            Clear Search
                        </button>
                    </div>
                )}

                {/* Loading */}
                {isLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                        {Array.from({ length: 12 }).map((_, index) => (
                            <CourseCardSkeleton key={index} />
                        ))}
                    </div>
                ) : isError ? (
                    <p className="text-center text-sm text-red-500">
                        Failed to load courses. Please try again.
                    </p>
                ) : filteredCourses.length === 0 ? (
                    <div className="text-center py-12">
                        <h3 className="text-sm font-semibold dark:text-white">
                            No Courses Found
                        </h3>

                        <p className="text-xs text-gray-500 mt-1">
                            Try searching with another course name.
                        </p>

                        {search && (
                            <button
                                onClick={clearSearch}
                                className="mt-3 text-xs text-blue-600 hover:underline"
                            >
                                Show All Courses
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                        {filteredCourses.map((course) => (
                            <Course key={course._id} course={course} />
                        ))}
                    </div>
                )}

            </div>
        </section>
    );
};

export default Courses;
