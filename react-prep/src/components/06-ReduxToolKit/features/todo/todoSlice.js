import { createSlice, nanoid } from "@reduxjs/toolkit";

const todoslice = createSlice(
    {
        name: "todo",
        initialState: {
            todos: [{ id: 1, text: "it all starting" }]
        },
        reducers: {
            addTodo: (state, action) => {
                const todo = {
                    id: nanoid(), text: action.payload
                }
                state.todos.push(todo);
            },
            removeTodo: (state, action) => {
                state.todos = state.todos.filter((todo) => todo.id !== action.payload);
                console.log(action.payload);
            },
            updateTodo:(state , action)=>{
const editTodo=state.todos.find((todo)=>todo.id===action.payload.id);
if(editTodo){
editTodo.text=action.payload.text;
}

            }
        }
    }
)
export const {addTodo , removeTodo ,updateTodo}=todoslice.actions;
export default todoslice.reducer;