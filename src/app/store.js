import { configureStore } from '@reduxjs/toolkit'
import rootReducer from './routeReducer';
import { authApi } from '../featured/api/authApi';
export const appStore = configureStore({
    reducer: rootReducer,
    middleware: (defaultMidleware) => defaultMidleware().concat(authApi.middleware)
});
