const { users } = require("./userData.js");

const resolvers = {
  Query: {
    hello: () => "hello world",
    getAllUsers: () => {
      return users;
    },
    getSingleUserById: async (_parent, _args, _context, _info) => {
      const { id } = _args;
      const user = await users.find((u) => u.id == id);
      return user;
    },
  },

  Mutation: {
    createUser: (_parent, _args, _context, _info) => {
      const { id, name, email, age } = _args;
      const newUser={
        id: id? id : users.length + 1,
        name,
        email,
        age
      }
      users.push(newUser)
      return newUser
    },
    updateUser:(_parent,_args,_context,_info)=>{
        const {id, name, email,age }=_args;
        const update=users.findIndex((u)=>u.id==id)
        const updateData={}
        if(name != undefined){
            updateData.name=name
        }
        if(email != undefined){
            updateData.email=email
        }
        if(age != undefined){
            updateData.age=age
        }
        const user= users[update]={...users[update],...updateData}
        return user
    },
    deleteUser:(_parent,_args,_context,_info)=>{
        const {id}=_args
        const user= users.findIndex((u)=>u.id==id)
        const dele=users.splice(user,1)
        return dele
    }

  },

};

module.exports = { resolvers };
