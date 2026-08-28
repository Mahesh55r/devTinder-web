import { createSlice } from "@reduxjs/toolkit";

const userReducer = createSlice({
    name: 'user',
    initialState: null,
    reducers: {
        addUser: (state, action) => {
            return action.payload
        }
    }
});

export const {addUser} = userReducer.actions;

export default userReducer.reducer