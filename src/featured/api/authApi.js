
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const USER_API = "http://localhost:8080/api/v1/user/";

export const authApi = createApi({
    reducerPath: "authApi",

    baseQuery: fetchBaseQuery({
        baseUrl: USER_API,
        credentials: "include",
    }),

    endpoints: (builder) => ({

        // Register API
        registerUser: builder.mutation({
            query: (inputData) => ({
                url: "register",
                method: "POST",
                body: inputData,
            }),
            async onQueryStarted(_, { queryFulfilled, dispatch }) {
                try {
                    const result = await queryFulfilled;
                    dispatch(userLoggedIn({ user: result.data.user }));
                } catch (error) {
                    console.log(error);
                }
            }

        }),

        // Login API
        loginUser: builder.mutation({
            query: (inputData) => ({
                url: "login",
                method: "POST",
                body: inputData,
            }),
        }),





        // Logout API
        // logoutUser: builder.mutation({
        //     query: () => ({
        //         url: "logout",
        //         method: "GET",
        //     }),
        // }),



        // // Load User API
        // loadUser: builder.query({
        //     query: () => ({
        //         url: "profile",
        //         method: "GET",
        //     }),
        // }),

    }),
});

export const {
    useRegisterUserMutation,
    useLoginUserMutation,
    // useLogoutUserMutation,
    // useLoadUserQuery,
} = authApi;
