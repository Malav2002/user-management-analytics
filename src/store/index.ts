import { configureStore } from '@reduxjs/toolkit'
import usersReducer from './slices/usersSlice'
import uiReducer from './slices/uiSlice'

export const store = configureStore({
  reducer: {
    users: usersReducer,
    ui: uiReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch