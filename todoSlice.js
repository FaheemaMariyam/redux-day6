import { createSlice, nanoid } from "@reduxjs/toolkit";
const todoSlice=createSlice({
    name:"todos",
    initialState:[],
    reducers:{
        addTodo:(state,action)=>{
            state.push({id:nanoid(),text:action.payload})
        },
        deleteTodo:(state,action)=>{
            return state.filter((todo)=>todo.id!==action.payload)
        },
        editTodo:(state,action)=>{
            const {id,newText}=action.payload;
            const todos=state.find((t)=>t.id===id);
            if(todos){
                todos.text=newText
            }
        }
    }
}) 
export const{addTodo,editTodo,deleteTodo}=todoSlice.actions;
export default todoSlice.reducer;