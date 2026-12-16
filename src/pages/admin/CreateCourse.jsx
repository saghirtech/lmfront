
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCreateCourseMutation } from "@/featured/api/courseApi";
import {
    Loader2,
    PlusCircle,
    BookOpen,
    Image,
    Video,
    PlayCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const CreateCourse = () => {
    const navigate = useNavigate();
    const [createCourse, { isLoading }] = useCreateCourseMutation();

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

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: name === "price" ? Number(value) : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !formData.title.trim() ||
            !formData.description.trim() ||
            !formData.category.trim()
        ) {
            toast.error("Please fill required fields");
            return;
        }

        try {
            await createCourse(formData).unwrap();
            toast.success("Course created successfully!");
            navigate("/");
        } catch (error) {
            toast.error(error?.data?.message || "Course creation failed");
        }
    };

    const fieldClass =
        "w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 dark:text-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500";

    return (
        <div className="mt-20 min-h-screen bg-gray-50 dark:bg-gray-950 px-4 py-6">
            <div className="max-w-xl mx-auto">

                <div className="text-center mb-5">
                    <div className="inline-flex p-3 rounded-2xl bg-blue-100 dark:bg-blue-900/40 mb-2">
                        <BookOpen className="w-6 h-6 text-blue-600" />
                    </div>

                    <h1 className="text-2xl font-bold dark:text-white">
                        Create Course
                    </h1>

                    <p className="text-xs text-gray-500 mt-1">
                        Add your course details below
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border dark:border-gray-800 p-4 sm:p-5 space-y-3"
                >
                    <div>
                        <label className="text-xs font-semibold dark:text-white">
                            Course Title *
                        </label>
                        <Input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter course title"
                            required
                            className="mt-1 h-9 text-sm"
                        />
                    </div>

                    <div>
                        <label className="text-xs font-semibold dark:text-white">
                            Subtitle
                        </label>
                        <Input
                            name="subtitle"
                            value={formData.subtitle}
                            onChange={handleChange}
                            placeholder="Short course subtitle"
                            className="mt-1 h-9 text-sm"
                        />
                    </div>

                    <div>
                        <label className="text-xs font-semibold dark:text-white">
                            Description *
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Write course description..."
                            rows={3}
                            required
                            className={`${fieldClass} mt-1 resize-none`}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs font-semibold dark:text-white">
                                Category *
                            </label>
                            <Input
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                placeholder="Web Development"
                                required
                                className="mt-1 h-9 text-sm"
                            />
                        </div>

                        <div>
                            <label className="text-xs font-semibold dark:text-white">
                                Price (Rs)
                            </label>
                            <Input
                                type="number"
                                name="price"
                                min="0"
                                value={formData.price}
                                onChange={handleChange}
                                className="mt-1 h-9 text-sm"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-semibold dark:text-white">
                            Course Level
                        </label>
                        <select
                            name="level"
                            value={formData.level}
                            onChange={handleChange}
                            className={`${fieldClass} mt-1 h-9`}
                        >
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Advanced">Advanced</option>
                        </select>
                    </div>

                    {/* Thumbnail Image */}
                    <div>
                        <label className="text-xs font-semibold dark:text-white flex items-center gap-2">
                            <Image size={15} />
                            Thumbnail Image URL
                        </label>

                        <Input
                            name="thumbnail"
                            value={formData.thumbnail}
                            onChange={handleChange}
                            placeholder="https://example.com/image.jpg"
                            className="mt-1 h-9 text-sm"
                        />

                        {formData.thumbnail && (
                            <img
                                src={formData.thumbnail}
                                alt="Course Preview"
                                className="mt-3 w-full h-36 object-cover rounded-lg border"
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                }}
                                onLoad={(e) => {
                                    e.currentTarget.style.display = "block";
                                }}
                            />
                        )}
                    </div>

                    {/* Course Video */}
                    <div>
                        <label className="text-xs font-semibold dark:text-white flex items-center gap-2">
                            <Video size={15} />
                            Course Intro Video URL
                        </label>

                        <Input
                            name="videoUrl"
                            value={formData.videoUrl}
                            onChange={handleChange}
                            placeholder="https://www.youtube.com/watch?v=..."
                            className="mt-1 h-9 text-sm"
                        />

                        <p className="text-xs text-gray-500 mt-1">
                            YouTube video link paste karein.
                        </p>
                    </div>

                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-10 rounded-lg bg-blue-600 hover:bg-blue-700"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                Creating...
                            </>
                        ) : (
                            <>
                                <PlusCircle className="w-4 h-4 mr-2" />
                                Create Course
                            </>
                        )}
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default CreateCourse;
