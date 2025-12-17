import { configureStore } from '@reduxjs/toolkit'
import todoReducer from './features/todos/todoSlice.js'
import darkSliceReducer from './features/preference/DarkSlice.js'
const store = configureStore({
  reducer: {
    todos: todoReducer,
    dark : darkSliceReducer,
  }
})

export default store;