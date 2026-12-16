
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    useCreateQuizMutation,
} from "@/featured/api/quizApi";
import { useGetTeacherDashboardQuery } from "@/featured/api/courseApi";
import { Plus, Trash2, Loader2, Save } from "lucide-react";

const CreateQuiz = () => {
    const navigate = useNavigate();

    const { data: dashboardData, isLoading: coursesLoading } =
        useGetTeacherDashboardQuery();

    const [createQuiz, { isLoading }] = useCreateQuizMutation();

    const courses =
        dashboardData?.courses ||
        dashboardData?.data?.courses ||
        [];

    const [form, setForm] = useState({
        title: "",
        description: "",
        course: "",
        duration: 30,
    });

    const [questions, setQuestions] = useState([
        {
            question: "",
            options: ["", "", "", ""],
            correctAnswer: 0,
            marks: 1,
        },
    ]);

    const updateQuestion = (index, field, value) => {
        setQuestions((prev) =>
            prev.map((q, i) =>
                i === index ? { ...q, [field]: value } : q
            )
        );
    };

    const updateOption = (qIndex, optionIndex, value) => {
        setQuestions((prev) =>
            prev.map((q, i) =>
                i === qIndex
                    ? {
                        ...q,
                        options: q.options.map((option, j) =>
                            j === optionIndex ? value : option
                        ),
                    }
                    : q
            )
        );
    };

    const addQuestion = () => {
        setQuestions((prev) => [
            ...prev,
            {
                question: "",
                options: ["", "", "", ""],
                correctAnswer: 0,
                marks: 1,
            },
        ]);
    };

    const removeQuestion = (index) => {
        if (questions.length === 1) return;
        setQuestions((prev) => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.course) {
            alert("Please select a course.");
            return;
        }

        const invalidQuestion = questions.some(
            (q) =>
                !q.question.trim() ||
                q.options.some((option) => !option.trim())
        );

        if (invalidQuestion) {
            alert("Please complete all questions and options.");
            return;
        }

        try {
            await createQuiz({
                ...form,
                duration: Number(form.duration),
                questions: questions.map((q) => ({
                    ...q,
                    marks: Number(q.marks),
                    correctAnswer: Number(q.correctAnswer),
                })),
            }).unwrap();

            alert("Quiz created successfully!");
            navigate("/teacher-dashboard");
        } catch (error) {
            alert(error?.data?.message || "Failed to create quiz.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Create New Quiz
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Create questions and test your students.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Quiz Details */}
                    <div className="bg-white dark:bg-gray-900 rounded-xl border dark:border-gray-800 p-5 space-y-4">
                        <h2 className="font-semibold text-lg dark:text-white">
                            Quiz Details
                        </h2>

                        <div>
                            <label className="text-sm font-medium dark:text-gray-200">
                                Quiz Title
                            </label>
                            <input
                                required
                                value={form.title}
                                onChange={(e) =>
                                    setForm({ ...form, title: e.target.value })
                                }
                                placeholder="Enter quiz title"
                                className="w-full mt-1 p-3 rounded-lg border bg-transparent dark:border-gray-700 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium dark:text-gray-200">
                                Description
                            </label>
                            <textarea
                                required
                                rows="3"
                                value={form.description}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        description: e.target.value,
                                    })
                                }
                                placeholder="Write quiz description..."
                                className="w-full mt-1 p-3 rounded-lg border bg-transparent dark:border-gray-700 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium dark:text-gray-200">
                                    Select Course
                                </label>
                                <select
                                    required
                                    value={form.course}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            course: e.target.value,
                                        })
                                    }
                                    className="w-full mt-1 p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                                >
                                    <option value="">
                                        {coursesLoading
                                            ? "Loading courses..."
                                            : "Choose a course"}
                                    </option>
                                    {courses.map((course) => (
                                        <option
                                            key={course._id}
                                            value={course._id}
                                        >
                                            {course.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="text-sm font-medium dark:text-gray-200">
                                    Duration (minutes)
                                </label>
                                <input
                                    type="number"
                                    min="1"
                                    required
                                    value={form.duration}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            duration: e.target.value,
                                        })
                                    }
                                    className="w-full mt-1 p-3 rounded-lg border bg-transparent dark:border-gray-700 dark:text-white"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Questions */}
                    {questions.map((q, index) => (
                        <div
                            key={index}
                            className="bg-white dark:bg-gray-900 rounded-xl border dark:border-gray-800 p-5 space-y-4"
                        >
                            <div className="flex justify-between items-center">
                                <h2 className="font-semibold dark:text-white">
                                    Question {index + 1}
                                </h2>

                                <button
                                    type="button"
                                    onClick={() => removeQuestion(index)}
                                    disabled={questions.length === 1}
                                    className="text-red-500 disabled:opacity-30"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>

                            <input
                                required
                                value={q.question}
                                onChange={(e) =>
                                    updateQuestion(
                                        index,
                                        "question",
                                        e.target.value
                                    )
                                }
                                placeholder="Write your question..."
                                className="w-full p-3 rounded-lg border bg-transparent dark:border-gray-700 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <div className="grid sm:grid-cols-2 gap-3">
                                {q.options.map((option, optionIndex) => (
                                    <div key={optionIndex}>
                                        <label className="text-xs text-gray-500">
                                            Option {optionIndex + 1}
                                        </label>
                                        <input
                                            required
                                            value={option}
                                            onChange={(e) =>
                                                updateOption(
                                                    index,
                                                    optionIndex,
                                                    e.target.value
                                                )
                                            }
                                            placeholder={`Enter option ${optionIndex + 1}`}
                                            className="w-full mt-1 p-3 rounded-lg border bg-transparent dark:border-gray-700 dark:text-white"
                                        />
                                    </div>
                                ))}
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium dark:text-gray-200">
                                        Correct Answer
                                    </label>
                                    <select
                                        value={q.correctAnswer}
                                        onChange={(e) =>
                                            updateQuestion(
                                                index,
                                                "correctAnswer",
                                                Number(e.target.value)
                                            )
                                        }
                                        className="w-full mt-1 p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                                    >
                                        {q.options.map((_, i) => (
                                            <option key={i} value={i}>
                                                Option {i + 1}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="text-sm font-medium dark:text-gray-200">
                                        Marks
                                    </label>
                                    <input
                                        type="number"
                                        min="1"
                                        required
                                        value={q.marks}
                                        onChange={(e) =>
                                            updateQuestion(
                                                index,
                                                "marks",
                                                e.target.value
                                            )
                                        }
                                        className="w-full mt-1 p-3 rounded-lg border bg-transparent dark:border-gray-700 dark:text-white"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}

                    <button
                        type="button"
                        onClick={addQuestion}
                        className="w-full py-3 border-2 border-dashed border-blue-400 text-blue-600 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-50 dark:hover:bg-gray-900"
                    >
                        <Plus size={18} />
                        Add Another Question
                    </button>

                    <button
                        type="submit"
                        disabled={isLoading || coursesLoading}
                        className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                        {isLoading ? (
                            <Loader2 className="animate-spin" size={19} />
                        ) : (
                            <Save size={19} />
                        )}
                        {isLoading ? "Creating Quiz..." : "Create Quiz"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateQuiz;
