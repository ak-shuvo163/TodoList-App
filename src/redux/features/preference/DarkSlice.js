import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    darkMode: false,
}
const darkSlice = createSlice({
    name: 'dark',
    initialState, 
    reducers: {
            toggleDarkMode: (state) => {
                state.darkMode = !state.darkMode
            }            
        }
})

export const { toggleDarkMode} = darkSlice.actions;
export default darkSlice.reducer;