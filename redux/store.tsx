import { configureStore } from '@reduxjs/toolkit'
import userReducer from './userSlice'
import commonReducer from './commonSlice'
import noteReducer from './noteSlice'

export const store = configureStore({
  reducer: {
    User: userReducer,
    common: commonReducer,
    note : noteReducer,
  },
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch