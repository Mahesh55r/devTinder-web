import { configureStore } from '@reduxjs/toolkit'
import userReducer from './userReducers'
import feedReducer from './feedReducer'


const appStore = configureStore({
  reducer: {
    user: userReducer,
    feed: feedReducer
  },
});

export default appStore