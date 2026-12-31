import { createSlice } from "@reduxjs/toolkit"


const initialState = {
    notifications:"",
    theme:"light"
}

const settingsSlice = createSlice({
    name:"settings",
    initialState,
    reducers:{
        setNotification:(state,action)=>{
            state.notifications = action.payload
        },
        setTheme:(state,action)=>{
            state.theme = action.payload
        }
    }
})

export const {setNotification,setTheme} = settingsSlice.actions
export default settingsSlice.reducer