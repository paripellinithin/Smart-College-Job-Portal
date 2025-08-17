import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const applyToJob = createAsyncThunk('applications/apply', async (jobId, { rejectWithValue }) => {
    try {
        const { data } = await api.post('/api/applications/apply', { jobId });
        return data;
    } catch (error) {
        return rejectWithValue(error.response.data.message);
    }
});

export const getMyApplications = createAsyncThunk('applications/getMy', async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.get('/api/applications/status');
        return data;
    } catch (error) {
        return rejectWithValue(error.response.data.message);
    }
});

const initialState = { applications: [], loading: false, loadingApply: false, error: null, success: false };

const applicationSlice = createSlice({
    name: 'applications',
    initialState,
    reducers: { resetApplyStatus: (state) => { state.success = false; state.error = null; } },
    extraReducers: (builder) => {
        builder
            .addCase(applyToJob.pending, (state) => { state.loadingApply = true; state.success = false; state.error = null; })
            .addCase(applyToJob.fulfilled, (state) => { state.loadingApply = false; state.success = true; })
            .addCase(applyToJob.rejected, (state, action) => { state.loadingApply = false; state.error = action.payload; })
            .addCase(getMyApplications.pending, (state) => { state.loading = true; })
            .addCase(getMyApplications.fulfilled, (state, action) => { state.loading = false; state.applications = action.payload; })
            .addCase(getMyApplications.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
    }
});
export const { resetApplyStatus } = applicationSlice.actions;
export default applicationSlice.reducer;
