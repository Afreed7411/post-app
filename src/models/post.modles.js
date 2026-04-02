const mongoose=require('mongoose')


const postSchema= new mongoose.Schema({

    image:{
        type:String,
        
    },
    caption:{
     type:String
    }

})

const postModle=  mongoose.model("post",postSchema)


module.exports=postModle