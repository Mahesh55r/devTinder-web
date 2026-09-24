import { configureStore } from '@reduxjs/toolkit'
import userReducer from './userReducers'
import feedReducer from './feedReducer'
import connectionReducer from './connectionReducer'
import requestReducer from './requestReducer'


const appStore = configureStore({
  reducer: {
    user: userReducer,
    feed: feedReducer,
    connections: connectionReducer,
    requests: requestReducer
  },
});

export default appStore