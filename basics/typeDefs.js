 export  const typeDefs = `#graphql
    type Users {
        id:ID
        name:String
        email:String
        age:Int
    }

    type Query {
      hello: String
      getAllUsers:[Users]
      getSingleUserById(id:ID):Users
    }

    type Mutation {
        createUser(id:ID,name:String,email:String,age:Int):Users
        updateUser(id:ID,name:String,email:String,age:Int):Users
        deleteUser(id:ID):Users
    }
   `;