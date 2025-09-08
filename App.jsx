import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, deleteTodo, editTodo } from './todoSlice';

function App() {
  const todos=useSelector((state)=>state.todos);
  const dispatch=useDispatch();
  const [input,setInput]=useState("");
  const [edit,setEdit]=useState(null);
  const handleAddEdit=()=>{
    if(input.trim()!==""){
      if(edit){
        dispatch(editTodo({id:edit,newText:input}));
        setEdit(null);
        setInput("")
      }
      else{
        dispatch(addTodo(input));
        setInput("")
      }
    }
  }
  return (
    <div>
      <input type="text" value={input} onChange={(e)=>setInput(e.target.value)} />
      <button onClick={handleAddEdit}>Add</button>
      <ul>
        {todos.map((todo)=>(
          <li key={todo.id}>{todo.text}
          <button onClick={()=>{setEdit(todo.id);setInput(todo.text)}}>Edit</button>
          <button onClick={()=>dispatch(deleteTodo(todo.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
