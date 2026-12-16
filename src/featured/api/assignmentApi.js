
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const assignmentApi = createApi({
    reducerPath: "assignmentApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:8080/api/v1/assignment/",
        credentials: "include",
    }),
    tagTypes: ["Assignment", "Submission"],
    endpoints: (builder) => ({
        getCourseAssignments: builder.query({
            query: (courseId) => `course/${courseId}`,
            providesTags: ["Assignment"],
        }),

        submitAssignment: builder.mutation({
            query: ({ id, answer, fileUrl }) => ({
                url: `${id}/submit`,
                method: "POST",
                body: { answer, fileUrl },
            }),
            invalidatesTags: ["Submission", "Assignment"],
        }),

        getMyAssignments: builder.query({
            query: () => "my-submissions",
            providesTags: ["Submission"],
        }),
    }),
});

export const {
    useGetCourseAssignmentsQuery,
    useSubmitAssignmentMutation,
    useGetMyAssignmentsQuery,
} = assignmentApi;
