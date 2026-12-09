import { combineReducers } from '@reduxjs/toolkit';
import authReducer from '../featured/authSlice';
import { authApi } from '../featured/api/authApi';

const rootReducer = combineReducers({
    [authApi.reducerPath]: authApi.reducer,
    auth: authReducer
});


export default rootReducer;