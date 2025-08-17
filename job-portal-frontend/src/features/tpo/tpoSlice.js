import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { toast } from 'react-toastify';

export const postNewJob = createAsyncThunk('tpo/postJob', async ({ jobData, navigate }, { rejectWithValue }) => {
    try {
        await api.post('/api/tpo/jobs', jobData);
        navigate('/dashboard/tpo');
    } catch (error) {
        return rejectWithValue(error.response.data.message);
    }
});

export const getPostedJobs = createAsyncThunk('tpo/getJobs', async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.get('/api/tpo/jobs');
        return data;
    } catch (error) {
        return rejectWithValue(error.response.data.message);
    }
});

export const getDashboardStats = createAsyncThunk('tpo/getStats', async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.get('/api/tpo/stats');
        return data;
    } catch (error) {
        return rejectWithValue(error.response.data.message);
    }
});

export const getApplicantsForJob = createAsyncThunk('tpo/getApplicants', async (jobId, { rejectWithValue }) => {
    try {
        const { data } = await api.get(`/api/tpo/jobs/${jobId}/applicants`);
        return data;
    } catch (error) {
        return rejectWithValue(error.response.data.message);
    }
});

export const updateApplicationStatus = createAsyncThunk('tpo/updateStatus', async ({ appId, status }, { rejectWithValue }) => {
    try {
        const { data } = await api.put(`/api/tpo/applications/${appId}/status`, { status });
        return data;
    } catch (error) {
        return rejectWithValue(error.response.data.message);
    }
});

export const aiFilterApplicants = createAsyncThunk('tpo/aiFilter', async (jobId, { rejectWithValue }) => {
    try {
        const { data } = await api.post(`/api/tpo/jobs/${jobId}/ai-filter`);
        return data;
    } catch (error) {
        return rejectWithValue(error.response.data.message);
    }
});

export const sendDeadlineReminder = createAsyncThunk('tpo/sendReminder', async (jobId, { rejectWithValue }) => {
    try {
        const { data } = await api.post(`/api/tpo/jobs/${jobId}/send-reminder`);
        return data.message;
    } catch (error) {
        return rejectWithValue(error.response.data.message);
    }
});

export const downloadShortlistedCSV = createAsyncThunk('tpo/downloadCSV', async ({ jobId, jobTitle }, { rejectWithValue }) => {
    try {
        const response = await api.get(`/api/tpo/jobs/${jobId}/download-csv`, { responseType: 'blob' });
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        const safeJobTitle = jobTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase();
        link.setAttribute('download', `shortlisted_${safeJobTitle}.csv`);
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
    } catch (error) {
        toast.error('Failed to download CSV. There may be no shortlisted candidates.');
        return rejectWithValue('Failed to download CSV.');
    }
});

const initialState = { jobs: [], applicants: [], stats: null, loading: false, error: null };
const tpoSlice = createSlice({
    name: 'tpo',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getPostedJobs.pending, (state) => { state.loading = true; })
            .addCase(getPostedJobs.fulfilled, (state, action) => { state.loading = false; state.jobs = action.payload; })
            .addCase(getApplicantsForJob.pending, (state) => { state.loading = true; })
            .addCase(getApplicantsForJob.fulfilled, (state, action) => { state.loading = false; state.applicants = action.payload; })
            .addCase(updateApplicationStatus.fulfilled, (state, action) => {
                state.applicants = state.applicants.map(app => 
                    app._id === action.payload._id ? { ...app, status: action.payload.status } : app
                );
            })
            .addCase(aiFilterApplicants.pending, (state) => { state.loadingFilter = true; })
            .addCase(aiFilterApplicants.fulfilled, (state, action) => { state.loadingFilter = false; state.applicants = action.payload; })
            .addCase(sendDeadlineReminder.pending, (state) => { state.loadingReminder = true; })
            .addCase(sendDeadlineReminder.fulfilled, (state) => { state.loadingReminder = false; })
            .addCase(getDashboardStats.fulfilled, (state, action) => { state.stats = action.payload; });
    }
});
export default tpoSlice.reducer;
