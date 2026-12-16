
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
    Loader2,
    BookOpen,
    UserRound,
    ArrowLeft,
    CheckCircle,
    PlayCircle
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useGetPublishedCoursesQuery } from "@/featured/api/courseApi";
import {
    useEnrollCourseMutation,
    useCheckEnrollmentQuery,
} from "@/featured/api/enrollmentApi";

const CourseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated } = useSelector((state) => state.auth);

    const { data, isLoading, isError } = useGetPublishedCoursesQuery();
    const course = data?.courses?.find((item) => item._id === id);

    const { data: enrollmentData } = useCheckEnrollmentQuery(id, {
        skip: !isAuthenticated || !id,
    });

    const [enrollCourse, { isLoading: enrolling }] =
        useEnrollCourseMutation();

    const isEnrolled = enrollmentData?.isEnrolled;

    const handleEnroll = async () => {
        if (!isAuthenticated) {
            navigate("/auth");
            return;
        }

        try {
            await enrollCourse(id).unwrap();
            alert("Successfully enrolled in this course!");
            navigate("/my-learning");
        } catch (error) {
            alert(error?.data?.message || "Enrollment failed. Please try again.");
        }
    };

    const getYoutubeEmbed = (url) => {
        if (!url) return "";

        try {
            const parsedUrl = new URL(url);

            if (parsedUrl.hostname.includes("youtu.be")) {
                return `https://www.youtube.com/embed/${parsedUrl.pathname.slice(1)}`;
            }

            if (parsedUrl.hostname.includes("youtube.com")) {
                const videoId = parsedUrl.searchParams.get("v");

                if (videoId) {
                    return `https://www.youtube.com/embed/${videoId}`;
                }

                if (parsedUrl.pathname.startsWith("/embed/")) {
                    return url;
                }
            }
        } catch {
            return "";
        }

        return "";
    };

    if (isLoading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <Loader2 className="h-7 w-7 animate-spin text-blue-600" />
            </div>
        );
    }

    if (isError || !course) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
                <h2 className="text-lg font-bold">Course not found</h2>
                <Button size="sm" onClick={() => navigate("/")}>
                    Go Home
                </Button>
            </div>
        );
    }

    const {
        title,
        subtitle,
        description,
        thumbnail,
        videoUrl,
        price,
        level,
        category,
        creator,
    } = course;

    const embedUrl = getYoutubeEmbed(videoUrl);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 px-3 py-4 sm:py-6">
            <div className="max-w-5xl mx-auto">

                {/* Back Button */}
                <Button
                    variant="outline"
                    size="sm"
                    className="h-8 text-xs mb-3"
                    onClick={() => navigate(-1)}
                >
                    <ArrowLeft className="h-3.5 w-3.5 mr-1" />
                    Back
                </Button>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">

                    {/* Left Content */}
                    <div className="lg:col-span-2 space-y-3">

                        {/* Course Image */}
                        <div className="overflow-hidden rounded-lg shadow-sm">
                            <img
                                src={thumbnail || "https://placehold.co/900x500?text=Course"}
                                alt={title}
                                className="w-full h-36 sm:h-48 md:h-56 object-cover"
                            />
                        </div>

                        {/* Course Information */}
                        <div className="bg-white dark:bg-gray-900 rounded-lg p-3 sm:p-4 shadow-sm space-y-3">

                            {/* Badges */}
                            <div className="flex flex-wrap gap-1.5">
                                <span className="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 px-2 py-1 rounded-full text-[10px]">
                                    {level || "Beginner"}
                                </span>

                                <span className="bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300 px-2 py-1 rounded-full text-[10px]">
                                    {category}
                                </span>
                            </div>

                            {/* Title */}
                            <div>
                                <h1 className="text-lg sm:text-xl font-bold dark:text-white">
                                    {title}
                                </h1>

                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    {subtitle}
                                </p>
                            </div>

                            {/* Instructor */}
                            <div className="flex items-center gap-2 border-y py-2.5 dark:border-gray-700">
                                <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center shrink-0">
                                    <UserRound className="h-4 w-4 text-blue-600" />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-[10px] text-gray-500">
                                        Instructor
                                    </p>
                                    <p className="text-xs font-semibold dark:text-white truncate">
                                        {creator?.name || "Instructor"}
                                    </p>
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <h2 className="text-sm font-bold mb-1.5 dark:text-white">
                                    About This Course
                                </h2>

                                <p className="text-xs text-gray-600 dark:text-gray-300 leading-5 whitespace-pre-line">
                                    {description}
                                </p>
                            </div>
                        </div>

                        {/* Intro Video */}
                        {embedUrl && (
                            <div className="bg-white dark:bg-gray-900 rounded-lg p-3 sm:p-4 shadow-sm">
                                <h2 className="text-sm font-bold mb-2.5 dark:text-white flex items-center gap-2">
                                    <PlayCircle className="h-4 w-4 text-blue-600" />
                                    Course Introduction
                                </h2>

                                <div className="aspect-video overflow-hidden rounded-lg">
                                    <iframe
                                        src={embedUrl}
                                        title="Course Introduction"
                                        className="w-full h-full"
                                        allowFullScreen
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Enrollment Card */}
                    <div>
                        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm p-3 sm:p-4 space-y-3 lg:sticky lg:top-20">

                            <h2 className="text-sm font-bold dark:text-white">
                                Course Details
                            </h2>

                            <p className="text-xl font-bold text-blue-600">
                                {Number(price) === 0 ? "Free" : `Rs ${price}`}
                            </p>

                            <div className="space-y-2.5 text-xs text-gray-600 dark:text-gray-300">

                                <div className="flex items-center gap-2">
                                    <BookOpen className="h-3.5 w-3.5 text-blue-600" />
                                    Online Course
                                </div>

                                <div className="flex items-center gap-2">
                                    <UserRound className="h-3.5 w-3.5 text-blue-600" />
                                    <span className="truncate">
                                        {creator?.name || "Instructor"}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <CheckCircle className="h-3.5 w-3.5 text-blue-600" />
                                    {level || "Beginner"} Level
                                </div>
                            </div>

                            <div className="border-t dark:border-gray-700 pt-3">
                                {isEnrolled ? (
                                    <Button
                                        className="w-full h-8 text-xs"
                                        onClick={() => navigate("/my-learning")}
                                    >
                                        Go to My Learning
                                    </Button>
                                ) : (
                                    <Button
                                        className="w-full h-8 text-xs"
                                        disabled={enrolling || Number(price) > 0}
                                        onClick={handleEnroll}
                                    >
                                        {enrolling ? (
                                            <>
                                                <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
                                                Enrolling...
                                            </>
                                        ) : Number(price) > 0 ? (
                                            "Payment Unavailable"
                                        ) : (
                                            "Enroll Now"
                                        )}
                                    </Button>
                                )}
                            </div>

                            <p className="text-[10px] text-gray-500 text-center">
                                {Number(price) === 0
                                    ? "Enroll in this free course."
                                    : "Payment integration is not available yet."}
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default CourseDetail;
