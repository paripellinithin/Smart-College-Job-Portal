import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const listJobs = createAsyncThunk('jobs/list', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/api/jobs');
    return data;
  } catch (error) {
    return rejectWithValue(error.response.data.message);
  }
});

export const getJobDetails = createAsyncThunk('jobs/details', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.get(`/api/jobs/${id}`);
    return data;
  } catch (error) {
    return rejectWithValue(error.response.data.message);
  }
});

const initialState = { jobs: [], job: {}, loading: false, error: null };

const jobSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(listJobs.pending, (state) => { state.loading = true; })
      .addCase(listJobs.fulfilled, (state, action) => { state.loading = false; state.jobs = action.payload; })
      .addCase(listJobs.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(getJobDetails.pending, (state) => { state.loading = true; })
      .addCase(getJobDetails.fulfilled, (state, action) => { state.loading = false; state.job = action.payload; })
      .addCase(getJobDetails.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  },
});
export default jobSlice.reducer;
