
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const COURSE_API = "http://localhost:8080/api/v1/course/";

export const courseApi = createApi({
    reducerPath: "courseApi",
    tagTypes: ["Course", "Dashboard"],

    baseQuery: fetchBaseQuery({
        baseUrl: COURSE_API,
        credentials: "include",
    }),

    endpoints: (builder) => ({

        // Get Published Courses
        getPublishedCourses: builder.query({
            query: () => "",
            providesTags: ["Course"],
        }),

        // Create Course
        createCourse: builder.mutation({
            query: (courseData) => ({
                url: "",
                method: "POST",
                body: courseData,
            }),
            invalidatesTags: ["Course", "Dashboard"],
        }),

        // Teacher Dashboard
        getTeacherDashboard: builder.query({
            query: () => "teacher/dashboard",
            providesTags: ["Dashboard"],
        }),

        // Get Teacher Course By ID
        getTeacherCourseById: builder.query({
            query: (id) => `teacher/course/${id}`,
            providesTags: ["Course"],
        }),

        // Update Course
        updateCourse: builder.mutation({
            query: ({ id, ...courseData }) => ({
                url: id,
                method: "PUT",
                body: courseData,
            }),
            invalidatesTags: ["Course", "Dashboard"],
        }),

        // Delete Course
        deleteCourse: builder.mutation({
            query: (id) => ({
                url: id,
                method: "DELETE",
            }),
            invalidatesTags: ["Course", "Dashboard"],
        }),

    }),
});

export const {
    useGetPublishedCoursesQuery,
    useCreateCourseMutation,
    useGetTeacherDashboardQuery,
    useGetTeacherCourseByIdQuery,
    useUpdateCourseMutation,
    useDeleteCourseMutation,
} = courseApi;
