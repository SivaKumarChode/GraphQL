export const typeDefs = `#graphql
type Todo {
    id :ID
    todo:String
    description:String
    isCompete:Boolean
    createdAt:String
    updatedAt:String
}

type User{
    id:ID
    username:String
    email:String
    password:String
    createdAt:String
    updatedAt:String
}
    type AuthRes {
    message:String
    token: String
    user:User
    }

    type Pagination {
        todos:[Todo]
        totalTodos:Int
        totalPages:Int
        currentPage:Int
    }


    type Query {
        hello : String
        getTodos(page:Int,limit:Int,search:String,sortBy:String,sortOrder:String):Pagination
        getTodoById(id:ID):Todo 
    }
    
    type Mutation {
        createTodo(todo:String , description:String):Todo
        updateTodo(todo:String ,description:String,isCompete:Boolean ,id:String):Todo
        deleteTodo(id:ID):Todo

        registerUser(username:String, email:String, password:String):AuthRes
        loginUser(email:String, password:String):AuthRes
    }
`;
// ,search:String,sortBy:String,sortOrder:String
// , search: "react", sortBy: "createdAt", sortOrder: "desc"
