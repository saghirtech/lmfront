
import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "../featured/authSlice";
import { authApi } from "../featured/api/authApi";
import { courseApi } from "../featured/api/courseApi";
import { enrollmentApi } from "../featured/api/enrollmentApi";
import { quizApi } from "../featured/api/quizApi";
import { assignmentApi } from "../featured/api/assignmentApi";

const rootReducer = combineReducers({
    [authApi.reducerPath]: authApi.reducer,
    [courseApi.reducerPath]: courseApi.reducer,
    [enrollmentApi.reducerPath]: enrollmentApi.reducer,
    [quizApi.reducerPath]: quizApi.reducer,
    [assignmentApi.reducerPath]: assignmentApi.reducer,
    auth: authReducer,
});

export default rootReducer;
