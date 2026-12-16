
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Loader2, Save, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import {
    useGetTeacherCourseByIdQuery,
    useUpdateCourseMutation
} from "@/featured/api/courseApi";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const EditCourse = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const {
        data,
        isLoading,
        isError
    } = useGetTeacherCourseByIdQuery(id);

    const [updateCourse, { isLoading: isUpdating }] =
        useUpdateCourseMutation();

    const course = data?.course;

    const [formData, setFormData] = useState({
        title: "",
        subtitle: "",
        description: "",
        category: "",
        price: 0,
        level: "Beginner",
        thumbnail: "",
        videoUrl: ""
    });

    useEffect(() => {
        if (course) {
            setFormData({
                title: course.title || "",
                subtitle: course.subtitle || "",
                description: course.description || "",
                category: course.category || "",
                price: course.price ?? 0,
                level: course.level || "Beginner",
                thumbnail: course.thumbnail || "",
                videoUrl: course.videoUrl || ""
            });
        }
    }, [course]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !formData.title.trim() ||
            !formData.description.trim() ||
            !formData.category.trim()
        ) {
            toast.error("Please fill all required fields");
            return;
        }

        try {
            await updateCourse({
                id,
                ...formData,
                price: Number(formData.price)
            }).unwrap();

            toast.success("Course updated successfully");
            navigate("/teacher-dashboard");

        } catch (error) {
            toast.error(
                error?.data?.message || "Failed to update course"
            );
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex justify-center items-center">
                <Loader2 className="animate-spin w-8 h-8 text-blue-600" />
            </div>
        );
    }

    if (isError || !course) {
        return (
            <div className="min-h-screen flex flex-col justify-center items-center gap-3">
                <p className="text-red-500">Course not found.</p>
                <Button onClick={() => navigate("/teacher-dashboard")}>
                    Back to Dashboard
                </Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 px-3 py-6">
            <div className="max-w-2xl mx-auto">

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate("/teacher-dashboard")}
                    className="mb-4"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                </Button>

                <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-4 sm:p-6">

                    <h1 className="text-xl font-bold dark:text-white">
                        Edit Course
                    </h1>

                    <p className="text-sm text-gray-500 mb-5 mt-1">
                        Update your course information
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-3">

                        <div>
                            <label className="text-sm font-medium">
                                Course Title *
                            </label>
                            <Input
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="Enter course title"
                                required
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium">
                                Subtitle
                            </label>
                            <Input
                                name="subtitle"
                                value={formData.subtitle}
                                onChange={handleChange}
                                placeholder="Course subtitle"
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium">
                                Description *
                            </label>
                            <Textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Enter course description"
                                rows={4}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label className="text-sm font-medium">
                                    Category *
                                </label>
                                <Input
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    placeholder="Category"
                                    required
                                />
                            </div>

                            <div>
                                <label className="text-sm font-medium">
                                    Price (Rs.)
                                </label>
                                <Input
                                    name="price"
                                    type="number"
                                    min="0"
                                    value={formData.price}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium">
                                Course Level
                            </label>
                            <select
                                name="level"
                                value={formData.level}
                                onChange={handleChange}
                                className="w-full h-10 px-3 rounded-md border bg-transparent text-sm dark:text-white"
                            >
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-sm font-medium">
                                Thumbnail URL
                            </label>
                            <Input
                                name="thumbnail"
                                value={formData.thumbnail}
                                onChange={handleChange}
                                placeholder="Enter image URL"
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium">
                                Video URL
                            </label>
                            <Input
                                name="videoUrl"
                                value={formData.videoUrl}
                                onChange={handleChange}
                                placeholder="Enter video URL"
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={isUpdating}
                        >
                            {isUpdating ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Updating...
                                </>
                            ) : (
                                <>
                                    <Save className="w-4 h-4 mr-2" />
                                    Update Course
                                </>
                            )}
                        </Button>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default EditCourse;
