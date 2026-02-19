import { TodoServices } from "../services/todoServices.js";

export const todoControllers={
    getTodoController:async(_a)=>{
        try {
            const todo=await TodoServices.getTodos(_a)
           return todo
        } catch (error) {
            console.log(error.message);
        }
    },
    getTodoByIdController:async(_a)=>{
        try {
            const todo=await TodoServices.getById(_a.id)
            return todo
        } catch (error) {
            console.log(error.message);
        }
    },
    createTodoController:async(_a)=>{
        const {todo,description, userId}=_a
        try {
            const t=await TodoServices.createTodo({todo,description,userId})
            return t
        } catch (error) {
            console.log(error.message);
        }
    },
    updateTodoController:async(_a,)=>{
        console.log(_a);
        
        try {
            const {id}=_a;
            const {todo,description,isComplete}=_a
            const t=await TodoServices.updateTodo({todo,description,isComplete},id)
           return t
        } catch (error) {
            console.log(error.message);
        }
    },
    deleteTodoController:async({id})=>{
        try {
            const t=await TodoServices.deleteTodo(id)
            return t
        } catch (error) {
            console.log(error.message);
        }
    },
}