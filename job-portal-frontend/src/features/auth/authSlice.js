
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';


export const login = createAsyncThunk('auth/login', async ({ email, password }, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/api/auth/login', { email, password });
    return data;
  } catch (error) {
    return rejectWithValue(error.response.data.message);
  }
});

export const register = createAsyncThunk('auth/register', async (userData, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/api/auth/register', userData);
    return data;
  } catch (error) {
    return rejectWithValue(error.response.data.message);
  }
});


export const logout = createAsyncThunk('auth/logout', async (_, { dispatch }) => {
  await api.post('/api/auth/logout');
  dispatch(clearAuth()); 
  document.location.href = '/login';
});

export const loadUser = createAsyncThunk('auth/loadUser', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/api/auth/profile');
    return data;
  } catch (error) {
    return rejectWithValue(null);
  }
});


const initialState = { userInfo: null, userProfile: null, loading: false, error: null };


const authSlice = createSlice({
  name: 'auth',
  initialState,
  
  reducers: {
    clearAuth: (state) => {
      state.userInfo = null;
      state.userProfile = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(login.fulfilled, (state, action) => { state.loading = false; state.userInfo = action.payload; })
      .addCase(login.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(register.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(register.fulfilled, (state, action) => { state.loading = false; state.userInfo = action.payload; })
      .addCase(register.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(loadUser.pending, (state) => { state.loading = true; })
      .addCase(loadUser.fulfilled, (state, action) => { state.loading = false; state.userInfo = action.payload; state.userProfile = action.payload; })
      .addCase(loadUser.rejected, (state) => { state.loading = false; });
  },
});


export const { clearAuth } = authSlice.actions;

export default authSlice.reducer;
