import { configureStore } from '@reduxjs/toolkit'
import userReducer from './userReducers'
import feedReducer from './feedReducer'
import connectionReducer from './connectionReducer'


const appStore = configureStore({
  reducer: {
    user: userReducer,
    feed: feedReducer,
    connections: connectionReducer
  },
});

export default appStore