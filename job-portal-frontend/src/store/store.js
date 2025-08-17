// --- FILE: src/store/store.js ---
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import jobReducer from '../features/jobs/jobSlice';
import applicationReducer from '../features/applications/applicationSlice';
import tpoReducer from '../features/tpo/tpoSlice';
import chatReducer from '../features/chat/chatSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    jobs: jobReducer,
    applications: applicationReducer,
    tpo: tpoReducer,
    chat: chatReducer,
  },
});
export default store;