import { createSlice } from "@reduxjs/toolkit";

const feedReducer = createSlice({
    name: 'feed',
    initialState: null,
    reducers: {
        addFeed: (state, action) => action.payload
    }
});

export const {addFeed} = feedReducer.actions
export default feedReducer.reducer