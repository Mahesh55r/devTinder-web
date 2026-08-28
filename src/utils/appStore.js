import { configureStore } from '@reduxjs/toolkit'
import userReducer from './userReducers'


const appStore = configureStore({
  reducer: {
    user: userReducer,
  },
});

export default appStore