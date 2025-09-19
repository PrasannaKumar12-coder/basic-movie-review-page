import mongoose from "mongoose";

const newSchema=new mongoose.Schema({
    name:{type:String,required:true},
    director:{type:String,required:true},
    hero:{type:String,required:true},
    rating:{type:Number,required:true},
    img:{type:String,required:true}
})
export default mongoose.model('Movie',newSchema)