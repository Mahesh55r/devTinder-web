import { createSlice } from "@reduxjs/toolkit";

const feedReducer = createSlice({
    name: 'feed',
    initialState: null,
    reducers: {
        addFeed: (state, action) => action.payload,
        removeFeed: (state, action) => {
            const newFeed = state.filter((item) => item._id !== action.payload);
            return newFeed;
        }
    }
});

export const {addFeed, removeFeed} = feedReducer.actions
export default feedReducer.reducer