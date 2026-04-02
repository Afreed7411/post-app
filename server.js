const app=require('./src/app')


const connectDB=require('./src/db/db')


const postModle=require("./src/models/post.modles")
  

connectDB()

app.listen(3000,()=>{
    console.log("the server is runninng on 3000")
})