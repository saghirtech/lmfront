
import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./routeReducer";

import { authApi } from "../featured/api/authApi";
import { courseApi } from "../featured/api/courseApi";
import { enrollmentApi } from "../featured/api/enrollmentApi";
import { quizApi } from "../featured/api/quizApi";
import { assignmentApi } from "../featured/api/assignmentApi";

export const appStore = configureStore({
    reducer: rootReducer,
    middleware: (defaultMiddleware) =>
        defaultMiddleware().concat(
            authApi.middleware,
            courseApi.middleware,
            enrollmentApi.middleware,
            quizApi.middleware,
            assignmentApi.middleware
        ),
});
