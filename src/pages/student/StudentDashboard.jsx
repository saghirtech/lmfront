
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    BookOpen,
    ClipboardList,
    FileText,
    Award,
    GraduationCap,
    Loader2,
    PlayCircle,
    LayoutDashboard,
    Compass,
    Search,
    CheckCircle2,
    Clock,
    ArrowRight,
    BookMarked,
    RefreshCw
} from "lucide-react";
import { toast } from "sonner";

import { useGetMyEnrolledCoursesQuery, useEnrollCourseMutation } from "@/featured/api/enrollmentApi";
import { useGetPublishedCoursesQuery } from "@/featured/api/courseApi";
import { useGetMyQuizResultsQuery } from "@/featured/api/quizApi";

import {
    useGetCourseAssignmentsQuery,
    useGetMyAssignmentsQuery,
    useSubmitAssignmentMutation
} from "@/featured/api/assignmentApi";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const StudentDashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("overview");
    const [search, setSearch] = useState("");

    const {
        data: enrollmentData,
        isLoading: coursesLoading,
        isError: enrollmentError,
        refetch: refetchEnrollments
    } = useGetMyEnrolledCoursesQuery();

    const {
        data: publishedData,
        isLoading: publishedLoading,
        isError: publishedError,
        refetch: refetchPublished
    } = useGetPublishedCoursesQuery();

    const { data: resultsData, isLoading: resultsLoading } =
        useGetMyQuizResultsQuery();

    const [enrollCourse, { isLoading: enrolling }] =
        useEnrollCourseMutation();

    const enrollments =
        enrollmentData?.enrollments ||
        enrollmentData?.data?.enrollments ||
        [];

    const results =
        resultsData?.results ||
        resultsData?.attempts ||
        resultsData?.data?.results ||
        [];

    const courses = enrollments
        .map((item) => item.course)
        .filter(Boolean);

    const publishedCourses =
        publishedData?.courses ||
        publishedData?.data?.courses ||
        [];

    const enrolledIds = useMemo(
        () => new Set(courses.map((course) => course._id)),
        [courses]
    );

    const availableCourses = publishedCourses.filter(
        (course) => !enrolledIds.has(course._id)
    );

    const filteredCourses = availableCourses.filter((course) => {
        const searchText = search.toLowerCase();

        return (
            course.title?.toLowerCase().includes(searchText) ||
            course.category?.toLowerCase().includes(searchText)
        );
    });

    const handleEnroll = async (courseId) => {
        try {
            await enrollCourse(courseId).unwrap();

            toast.success("Successfully enrolled in course!");

            await refetchEnrollments();
            setActiveTab("courses");
        } catch (error) {
            toast.error(
                error?.data?.message || "Unable to enroll in this course."
            );
        }
    };

    const tabs = [
        { id: "overview", label: "Overview", icon: LayoutDashboard },
        { id: "explore", label: "Explore Courses", icon: Compass },
        { id: "courses", label: "My Learning", icon: BookOpen },
        { id: "quizzes", label: "Quizzes", icon: ClipboardList },
        { id: "assignments", label: "Assignments", icon: FileText },
        { id: "results", label: "Results", icon: Award },
    ];

    const stats = [
        {
            title: "Enrolled Courses",
            value: courses.length,
            icon: BookOpen,
            color: "bg-blue-50 text-blue-600 dark:bg-blue-950"
        },
        {
            title: "Quiz Attempts",
            value: results.length,
            icon: ClipboardList,
            color: "bg-purple-50 text-purple-600 dark:bg-purple-950"
        },
        {
            title: "Available Courses",
            value: availableCourses.length,
            icon: GraduationCap,
            color: "bg-green-50 text-green-600 dark:bg-green-950"
        }
    ];

    if (coursesLoading || resultsLoading || publishedLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
                <Loader2 className="animate-spin text-green-600" size={38} />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-gray-950 pt-24 pb-10 px-3 sm:px-6">
            <div className="max-w-7xl mx-auto">

                {/* Welcome Header */}
                <div className="rounded-2xl bg-linear-to-r from-green-700 to-emerald-500 p-6 sm:p-8 text-white mb-7 shadow-lg">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                        <div>
                            <p className="text-green-100 text-sm mb-2">
                                Welcome to your learning space
                            </p>

                            <h1 className="text-2xl sm:text-3xl font-bold">
                                Student Dashboard
                            </h1>

                            <p className="text-green-50 text-sm mt-2">
                                Learn new skills, explore courses and track your progress.
                            </p>
                        </div>

                        <div className="flex gap-2">
                            <Button
                                onClick={() => setActiveTab("explore")}
                                className="bg-white text-green-700 hover:bg-green-50"
                            >
                                Explore Courses
                                <ArrowRight size={16} className="ml-2" />
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex gap-2 overflow-x-auto pb-3 mb-6">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;

                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab.id
                                    ? "bg-green-600 text-white shadow-md"
                                    : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border dark:border-gray-800 hover:border-green-500"
                                    }`}
                            >
                                <Icon size={17} />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Overview */}
                {activeTab === "overview" && (
                    <div className="space-y-7">

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {stats.map((stat) => {
                                const Icon = stat.icon;

                                return (
                                    <Card key={stat.title} className="border-0 shadow-sm dark:bg-gray-900">
                                        <CardContent className="p-5 flex items-center gap-4">
                                            <div className={`p-4 rounded-xl ${stat.color}`}>
                                                <Icon size={24} />
                                            </div>

                                            <div>
                                                <p className="text-sm text-gray-500">
                                                    {stat.title}
                                                </p>

                                                <h2 className="text-2xl font-bold dark:text-white">
                                                    {stat.value}
                                                </h2>
                                            </div>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>

                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <h2 className="text-xl font-bold dark:text-white">
                                    Continue Learning
                                </h2>
                                <p className="text-sm text-gray-500 mt-1">
                                    Pick up where you left off.
                                </p>
                            </div>

                            <Button
                                variant="outline"
                                onClick={() => setActiveTab("courses")}
                            >
                                View All
                            </Button>
                        </div>

                        {enrollmentError ? (
                            <ErrorMessage onRetry={refetchEnrollments} />
                        ) : (
                            <CourseGrid
                                courses={courses.slice(0, 3)}
                                navigate={navigate}
                            />
                        )}

                        <div className="flex items-center justify-between gap-3 pt-2">
                            <div>
                                <h2 className="text-xl font-bold dark:text-white">
                                    Discover New Courses
                                </h2>
                                <p className="text-sm text-gray-500 mt-1">
                                    Find your next learning opportunity.
                                </p>
                            </div>

                            <Button
                                variant="outline"
                                onClick={() => setActiveTab("explore")}
                            >
                                Explore All
                            </Button>
                        </div>

                        {publishedError ? (
                            <ErrorMessage onRetry={refetchPublished} />
                        ) : (
                            <ExploreGrid
                                courses={availableCourses.slice(0, 3)}
                                onEnroll={handleEnroll}
                                enrolling={enrolling}
                                navigate={navigate}
                            />
                        )}
                    </div>
                )}

                {/* Explore Courses */}
                {activeTab === "explore" && (
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold dark:text-white">
                                Explore Courses
                            </h2>
                            <p className="text-sm text-gray-500 mt-1">
                                Discover courses and enroll to start learning.
                            </p>
                        </div>

                        <div className="relative max-w-md">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search courses or categories..."
                                className="w-full pl-10 pr-4 py-3 rounded-xl border bg-white dark:bg-gray-900 dark:border-gray-800 dark:text-white outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        {publishedError ? (
                            <ErrorMessage onRetry={refetchPublished} />
                        ) : (
                            <ExploreGrid
                                courses={filteredCourses}
                                onEnroll={handleEnroll}
                                enrolling={enrolling}
                                navigate={navigate}
                            />
                        )}
                    </div>
                )}

                {/* My Learning */}
                {activeTab === "courses" && (
                    <div className="space-y-5">
                        <div>
                            <h2 className="text-2xl font-bold dark:text-white">
                                My Learning
                            </h2>
                            <p className="text-sm text-gray-500 mt-1">
                                All your enrolled courses in one place.
                            </p>
                        </div>

                        {enrollmentError ? (
                            <ErrorMessage onRetry={refetchEnrollments} />
                        ) : (
                            <CourseGrid courses={courses} navigate={navigate} />
                        )}
                    </div>
                )}

                {/* Quizzes */}
                {activeTab === "quizzes" && (
                    <Card className="border-0 shadow-sm dark:bg-gray-900">
                        <CardContent className="p-8 text-center">
                            <ClipboardList className="mx-auto mb-4 text-purple-500" size={45} />

                            <h2 className="text-xl font-bold dark:text-white">
                                Course Quizzes
                            </h2>

                            <p className="text-sm text-gray-500 mt-2">
                                Open your enrolled course to find available quizzes.
                            </p>

                            <Button
                                className="mt-5 bg-green-600 hover:bg-green-700"
                                onClick={() => setActiveTab("courses")}
                            >
                                View My Courses
                            </Button>
                        </CardContent>
                    </Card>
                )}

                {/* Assignments */}
                {activeTab === "assignments" && (
                    <AssignmentSection courses={courses} />
                )}

                {/* Results */}
                {activeTab === "results" && (
                    <div className="space-y-5">
                        <div>
                            <h2 className="text-2xl font-bold dark:text-white">
                                Quiz Results
                            </h2>
                            <p className="text-sm text-gray-500 mt-1">
                                Review your quiz performance.
                            </p>
                        </div>

                        {results.length === 0 ? (
                            <EmptyState
                                icon={Award}
                                title="No quiz results yet"
                                description="Your completed quiz results will appear here."
                            />
                        ) : (
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {results.map((result) => (
                                    <Card key={result._id} className="border-0 shadow-sm dark:bg-gray-900">
                                        <CardContent className="p-5 space-y-3">
                                            <div className="p-3 bg-purple-50 dark:bg-purple-950 rounded-xl w-fit">
                                                <Award className="text-purple-600" size={22} />
                                            </div>

                                            <h3 className="font-bold dark:text-white">
                                                {result.quiz?.title || "Quiz"}
                                            </h3>

                                            <p className="text-sm text-gray-500">
                                                {result.quiz?.course?.title || "Course"}
                                            </p>

                                            <div className="flex justify-between items-center pt-2 border-t dark:border-gray-800">
                                                <span className="text-sm text-gray-500">
                                                    Your Score
                                                </span>

                                                <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                                                    {result.obtainedMarks} / {result.totalMarks}
                                                </Badge>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};


// EXPLORE COURSE GRID
const ExploreGrid = ({ courses, onEnroll, enrolling, navigate }) => {
    if (!courses.length) {
        return (
            <EmptyState
                icon={Compass}
                title="No courses available"
                description="No new courses found. Try another search or check back later."
            />
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {courses.map((course) => (
                <Card
                    key={course._id}
                    className="overflow-hidden border-0 shadow-sm dark:bg-gray-900 hover:shadow-lg transition-shadow"
                >
                    <img
                        src={course.thumbnail || "https://placehold.co/600x350?text=Course"}
                        alt={course.title}
                        className="w-full h-44 object-cover"
                    />

                    <CardContent className="p-5 space-y-3">
                        <div className="flex justify-between items-center gap-2">
                            <Badge variant="secondary">
                                {course.category || "General"}
                            </Badge>

                            <span className="text-sm font-bold text-green-600">
                                {Number(course.price) === 0
                                    ? "Free"
                                    : `Rs. ${course.price}`}
                            </span>
                        </div>

                        <h3 className="font-bold text-lg dark:text-white line-clamp-1">
                            {course.title}
                        </h3>

                        <p className="text-sm text-gray-500 line-clamp-2 min-h-10">
                            {course.subtitle || course.description || "Explore this course and start learning."}
                        </p>

                        <div className="flex justify-between text-xs text-gray-500">
                            <span>{course.level || "All Levels"}</span>
                            <span>
                                {course.creator?.name || "Instructor"}
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-2">
                            <Button
                                variant="outline"
                                onClick={() => navigate(`/course-detail/${course._id}`)}
                            >
                                Details
                            </Button>

                            <Button
                                disabled={enrolling}
                                onClick={() => onEnroll(course._id)}
                                className="bg-green-600 hover:bg-green-700"
                            >
                                {enrolling ? (
                                    <Loader2 size={16} className="animate-spin" />
                                ) : (
                                    "Enroll Now"
                                )}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};


// ENROLLED COURSE GRID
const CourseGrid = ({ courses, navigate }) => {
    if (!courses.length) {
        return (
            <EmptyState
                icon={BookMarked}
                title="No enrolled courses"
                description="Explore available courses and start your learning journey."
            />
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {courses.map((course) => (
                <Card
                    key={course._id}
                    className="overflow-hidden border-0 shadow-sm dark:bg-gray-900 hover:shadow-lg transition-shadow"
                >
                    <img
                        src={course.thumbnail || "https://placehold.co/600x350?text=Course"}
                        alt={course.title}
                        className="w-full h-44 object-cover"
                    />

                    <CardContent className="p-5 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                            <Badge variant="secondary">
                                {course.category || "Course"}
                            </Badge>

                            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                                <CheckCircle2 size={13} className="mr-1" />
                                Enrolled
                            </Badge>
                        </div>

                        <h3 className="font-bold text-lg dark:text-white line-clamp-1">
                            {course.title}
                        </h3>

                        <p className="text-sm text-gray-500">
                            {course.level || "All Levels"}
                        </p>

                        <Button
                            className="w-full bg-green-600 hover:bg-green-700"
                            onClick={() => navigate(`/course-detail/${course._id}`)}
                        >
                            <PlayCircle size={17} className="mr-2" />
                            Continue Learning
                        </Button>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};


// ASSIGNMENT SECTION
const AssignmentSection = ({ courses }) => {
    const [selectedCourse, setSelectedCourse] = useState("");
    const [selectedAssignment, setSelectedAssignment] = useState(null);
    const [answer, setAnswer] = useState("");
    const [fileUrl, setFileUrl] = useState("");

    const {
        data: assignmentData,
        isLoading: assignmentsLoading
    } = useGetCourseAssignmentsQuery(selectedCourse, {
        skip: !selectedCourse
    });

    const { data: submissionData, isLoading: submissionsLoading } =
        useGetMyAssignmentsQuery();

    const [submitAssignment, { isLoading: isSubmitting }] =
        useSubmitAssignmentMutation();

    const assignments =
        assignmentData?.assignments ||
        assignmentData?.data?.assignments ||
        [];

    const submissions =
        submissionData?.submissions ||
        submissionData?.data?.submissions ||
        [];

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!answer.trim() && !fileUrl.trim()) {
            toast.error("Please enter an answer or file URL.");
            return;
        }

        try {
            await submitAssignment({
                id: selectedAssignment._id,
                answer,
                fileUrl
            }).unwrap();

            toast.success("Assignment submitted successfully!");

            setAnswer("");
            setFileUrl("");
            setSelectedAssignment(null);
        } catch (error) {
            toast.error(
                error?.data?.message || "Assignment submission failed."
            );
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold dark:text-white">
                    My Assignments
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                    View and submit your course assignments.
                </p>
            </div>

            <Card className="border-0 shadow-sm dark:bg-gray-900">
                <CardContent className="p-5">
                    <label className="text-sm font-semibold dark:text-white">
                        Select Course
                    </label>

                    <select
                        value={selectedCourse}
                        onChange={(e) => {
                            setSelectedCourse(e.target.value);
                            setSelectedAssignment(null);
                        }}
                        className="w-full mt-2 p-3 rounded-xl border dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                    >
                        <option value="">Choose your course</option>

                        {courses.map((course) => (
                            <option key={course._id} value={course._id}>
                                {course.title}
                            </option>
                        ))}
                    </select>
                </CardContent>
            </Card>

            {assignmentsLoading && (
                <div className="flex justify-center p-6">
                    <Loader2 className="animate-spin text-green-600" />
                </div>
            )}

            {selectedCourse && !assignmentsLoading && (
                assignments.length === 0 ? (
                    <EmptyState
                        icon={FileText}
                        title="No assignments available"
                        description="Your teacher has not published assignments for this course yet."
                    />
                ) : (
                    <div className="grid sm:grid-cols-2 gap-4">
                        {assignments.map((assignment) => (
                            <Card key={assignment._id} className="border-0 shadow-sm dark:bg-gray-900">
                                <CardContent className="p-5 space-y-3">
                                    <div className="flex justify-between gap-2">
                                        <h3 className="font-bold dark:text-white">
                                            {assignment.title}
                                        </h3>

                                        <Badge variant="secondary">
                                            {assignment.totalMarks} Marks
                                        </Badge>
                                    </div>

                                    <p className="text-sm text-gray-500">
                                        {assignment.description}
                                    </p>

                                    <p className="text-xs text-gray-500 flex items-center gap-2">
                                        <Clock size={14} />
                                        Due: {assignment.dueDate
                                            ? new Date(assignment.dueDate).toLocaleDateString()
                                            : "Not specified"}
                                    </p>

                                    <Button
                                        className="w-full bg-green-600 hover:bg-green-700"
                                        onClick={() => setSelectedAssignment(assignment)}
                                    >
                                        Submit Assignment
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )
            )}

            {selectedAssignment && (
                <Card className="border-0 shadow-sm dark:bg-gray-900">
                    <CardContent className="p-5 space-y-4">
                        <h3 className="font-bold dark:text-white">
                            Submit: {selectedAssignment.title}
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-3">
                            <textarea
                                rows="4"
                                value={answer}
                                onChange={(e) => setAnswer(e.target.value)}
                                placeholder="Write your assignment answer..."
                                className="w-full p-3 rounded-xl border dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                            />

                            <input
                                type="url"
                                value={fileUrl}
                                onChange={(e) => setFileUrl(e.target.value)}
                                placeholder="Paste assignment file URL (optional)"
                                className="w-full p-3 rounded-xl border dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                            />

                            <div className="flex flex-col sm:flex-row gap-2">
                                <Button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex-1 bg-green-600 hover:bg-green-700"
                                >
                                    {isSubmitting ? "Submitting..." : "Submit Work"}
                                </Button>

                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setSelectedAssignment(null)}
                                >
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            )}

            <div className="space-y-3">
                <h3 className="text-lg font-bold dark:text-white">
                    My Submissions
                </h3>

                {submissionsLoading ? (
                    <Loader2 className="animate-spin text-green-600" />
                ) : submissions.length === 0 ? (
                    <p className="text-sm text-gray-500">
                        No submissions yet.
                    </p>
                ) : (
                    <div className="grid sm:grid-cols-2 gap-3">
                        {submissions.map((submission) => (
                            <Card key={submission._id} className="border-0 shadow-sm dark:bg-gray-900">
                                <CardContent className="p-5 space-y-2">
                                    <h4 className="font-semibold dark:text-white">
                                        {submission.assignment?.title || "Assignment"}
                                    </h4>

                                    <Badge variant={submission.status === "graded" ? "default" : "secondary"}>
                                        {submission.status || "submitted"}
                                    </Badge>

                                    {submission.status === "graded" && (
                                        <p className="text-sm dark:text-white">
                                            Marks: {submission.obtainedMarks} / {
                                                submission.assignment?.totalMarks ?? "-"
                                            }
                                        </p>
                                    )}

                                    {submission.feedback && (
                                        <p className="text-sm text-gray-500">
                                            Feedback: {submission.feedback}
                                        </p>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};


// EMPTY STATE
const EmptyState = ({ icon: Icon, title, description }) => (
    <Card className="border-0 shadow-sm dark:bg-gray-900">
        <CardContent className="p-10 text-center">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-green-50 dark:bg-green-950 flex items-center justify-center mb-4">
                <Icon size={30} className="text-green-600" />
            </div>

            <h3 className="font-bold text-lg dark:text-white">
                {title}
            </h3>

            <p className="text-sm text-gray-500 mt-2">
                {description}
            </p>
        </CardContent>
    </Card>
);


// API ERROR
const ErrorMessage = ({ onRetry }) => (
    <Card className="border-0 shadow-sm dark:bg-gray-900">
        <CardContent className="p-7 text-center">
            <p className="text-sm text-red-500 mb-4">
                Failed to load data. Please check your connection.
            </p>

            <Button variant="outline" onClick={onRetry}>
                <RefreshCw size={15} className="mr-2" />
                Try Again
            </Button>
        </CardContent>
    </Card>
);

export default StudentDashboard;
