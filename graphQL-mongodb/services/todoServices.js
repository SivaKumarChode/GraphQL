import Todo from "../models/TodoModel.js";

export const TodoServices = {
  // getTodo: async (_a) => {
  //   console.log("_a---->",_a);
  //   const {page,limit, search, sortBy, sortOrder,userId}=_a
  //   // console.log("userId--->",userId);
    
  //   try {
  //     const skip=(page-1)*limit
  //     console.log("skip--->",skip);

  //     const totalTodos= await Todo.countDocuments(userId)
  //     console.log("total-todos----> ",totalTodos);
      
  //     const todos = await Todo.find({userId});
  //     return todos;
  //   } catch (error) {
  //     console.log(error.message);
  //   }
  // },
    getTodos: async ({ userId, page = 1, limit = 5 ,search,  sortBy = "createdAt",
  sortOrder = "desc",}) => {
      console.log("userId-->",userId);
      console.log("search-->",search);

      
    const skip = (page - 1) * limit;
      console.log("skip--->",skip);

      
      const filter={
        userId,
        $or:[
          {todo:{$regex:search ,$options:"i"}},
          {description:{$regex:search ,$options:"i"}}
        ]
      }
      console.log("filter--->",filter);
      
      const sort={
        [sortBy]:sortOrder ==="asc"? 1 : -1
      }
    // total count for that user
    const totalTodos = await Todo.countDocuments(filter);
      console.log("totalTodos--->",totalTodos);
      
    // fetch paginated todos

    const todos = await Todo.find(filter)
      .skip(skip)
      .limit(limit)
      .sort(sort)
    console.log(todos);
    
    const totalPages = Math.ceil(totalTodos / limit);
      console.log(totalPages);
      
    return {
      todos,
      totalTodos,
      totalPages,
      currentPage: page,
    };
  },
  getById: async (id) => {
    try {
      const user = await Todo.findById(id);
      return user;
    } catch (error) {
      console.log(error.message);
    }
  },
  createTodo: async (todoData) => {
    console.log(todoData);
    
    try {
      const newUser = new Todo({
        todo: todoData.todo,
        description:todoData.description,
        isCompete: false,
        userId:todoData.userId
      });
      console.log(newUser);
      
      await newUser.save();
      return newUser;
    } catch (error) {
      console.log(error.message);
    }
  },
  updateTodo: async (todoData,todoId) => {
    try {
      const updateData = {};
      if (todoData.todo !== undefined) {
        updateData.todo = todoData.todo;
      }
      if (todoData.description !== undefined) {
        updateData.description = todoData.description;
      }
      if (todoData.isComplete !== undefined) {
        updateData.isComplete = todoData.isComplete;
      }
      const update = await Todo.findByIdAndUpdate(todoId, updateData, {
        new: true,
      });
      return update;
    } catch (error) {
      console.log(error.message);
    }
  },
  deleteTodo: async (todoId) => {
    try {
      const user = await Todo.findByIdAndDelete(todoId);
      return user;
    } catch (error) {
      console.log(error.message);
    }
  },
};
