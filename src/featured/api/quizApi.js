
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const quizApi = createApi({
    reducerPath: "quizApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:8080/api/v1/quiz/",
        credentials: "include",
    }),

    tagTypes: ["Quiz", "QuizResult"],

    endpoints: (builder) => ({

        // Create Quiz
        createQuiz: builder.mutation({
            query: (quizData) => ({
                url: "",
                method: "POST",
                body: quizData,
            }),
            invalidatesTags: ["Quiz"],
        }),

        // Get Course Quizzes
        getCourseQuizzes: builder.query({
            query: (courseId) => `course/${courseId}`,
            providesTags: ["Quiz"],
        }),

        // Get Single Quiz
        getQuizById: builder.query({
            query: (id) => id,
        }),

        // Submit Quiz
        submitQuiz: builder.mutation({
            query: ({ id, answers }) => ({
                url: `${id}/submit`,
                method: "POST",
                body: { answers },
            }),
            invalidatesTags: ["QuizResult"],
        }),

        // Get My Results
        getMyQuizResults: builder.query({
            query: () => "my-results",
            providesTags: ["QuizResult"],
        }),

    }),
});

export const {
    useCreateQuizMutation,
    useGetCourseQuizzesQuery,
    useGetQuizByIdQuery,
    useSubmitQuizMutation,
    useGetMyQuizResultsQuery,
} = quizApi;
