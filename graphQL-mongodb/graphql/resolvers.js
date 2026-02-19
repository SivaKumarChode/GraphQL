import { todoControllers } from "../controllers/todoControllers.js"
import { userControllers } from "../controllers/user.js"
export const resolvers={
    Query :{
        hello:()=>{
            return "hello world "
        },
        getTodos:async(_p,_a,_c,_i)=>{
            if(!_c.user) throw new Error("unauthorized !!");
            console.log("user-->",_c.user.id);
            
            return await todoControllers.getTodoController({
                userId:_c.user.id,..._a
            }) 
        },
        getTodoById:async(_parent,_args,_context,_info)=>{
            console.log("context-->",_context.user);
            if (!_context.user) throw new Error("Unauthorized ❌")
            return await todoControllers.getTodoByIdController(_args)
        }
    },

    Mutation: {
        createTodo:async(_p,_a,_c,_i)=>{
            if(!_c.user)throw new Error("unauthorized");
            return await todoControllers.createTodoController({
                ..._a,userId:_c.user.id
            })
        },
        updateTodo:async(_p,_a,_c,_i)=>{
            return await todoControllers.updateTodoController(_a)
        },
        deleteTodo:async(_p,_a,_c,_i)=>{
            return await todoControllers.deleteTodoController(_a)
        },

        registerUser:async(_p,_a,_c,_i)=>{
            return await userControllers.registerController(_a)
        },
        loginUser:async(_p,_a,_c,_i)=>{
            return await userControllers.loginController(_a)
        }
    }
}