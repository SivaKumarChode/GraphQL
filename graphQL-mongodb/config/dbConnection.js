import mongoose  from "mongoose";

export const  dbConnection =async()=>{
    try {
        await mongoose.connect("mongodb://localhost:27017/graphql-basics-level-1")
        console.log(`db connected successfully`);
    } catch (error) {
        console.log(error.message);
    }
}