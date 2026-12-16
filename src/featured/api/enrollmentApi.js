
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const ENROLLMENT_API = "http://localhost:8080/api/v1/enrollment/";

export const enrollmentApi = createApi({
    reducerPath: "enrollmentApi",
    tagTypes: ["Enrollment"],

    baseQuery: fetchBaseQuery({
        baseUrl: ENROLLMENT_API,
        credentials: "include",
    }),

    endpoints: (builder) => ({

        // Enroll in course
        enrollCourse: builder.mutation({
            query: (courseId) => ({
                url: courseId,
                method: "POST",
            }),
            invalidatesTags: ["Enrollment"],
        }),

        // Get my enrolled courses
        getMyEnrolledCourses: builder.query({
            query: () => ({
                url: "my-enrollments",
                method: "GET",
            }),
            providesTags: ["Enrollment"],
        }),

        // Check enrollment
        checkEnrollment: builder.query({
            query: (courseId) => ({
                url: `check/${courseId}`,
                method: "GET",
            }),
            providesTags: ["Enrollment"],
        }),

    }),
});

export const {
    useEnrollCourseMutation,
    useGetMyEnrolledCoursesQuery,
    useCheckEnrollmentQuery,
} = enrollmentApi;
