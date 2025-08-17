import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const getChatResponse = createAsyncThunk('chat/getResponse', async (prompt, { dispatch, rejectWithValue }) => {
    try {
        dispatch(addUserMessage(prompt));
        const { data } = await api.post('/api/chat', { prompt });
        return data.response;
    } catch (error) {
        return rejectWithValue(error.response.data.message);
    }
});

const initialState = {
    messages: [{ sender: 'bot', text: 'Hello! How can I help you with your career preparation today?' }],
    loading: false,
    error: null,
};

const chatSlice = createSlice({
    name: 'chat',
    initialState,
    reducers: {
        addUserMessage: (state, action) => {
            state.messages.push({ sender: 'user', text: action.payload });
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getChatResponse.pending, (state) => { state.loading = true; })
            .addCase(getChatResponse.fulfilled, (state, action) => { state.loading = false; state.messages.push({ sender: 'bot', text: action.payload }); })
            .addCase(getChatResponse.rejected, (state, action) => { state.loading = false; state.messages.push({ sender: 'bot', text: `Error: ${action.payload}` }); });
    }
});
export const { addUserMessage } = chatSlice.actions;
export default chatSlice.reducer;
