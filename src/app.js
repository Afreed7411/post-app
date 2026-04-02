const express=require('express')
require('dotenv').config()

const multer=require('multer')

const  uploadFile=require('./services/storage.service')
const postModle=require('./models/post.modles')

const ejs=require('ejs')
 

const app=express()

const upload=multer({storage:multer.memoryStorage()})


app.use(express.json())
app.use(express.urlencoded({ extended: true })); // Use built-in URL-encoded parser

app.set('view engine','ejs')

// app.get('/',(req,res)=>{

//     res.render("index")

// })
app.post('/create-post', upload.single("image"), async (req,res)=>{

    console.log(req.body)
    console.log(req.file)

    const result= await  uploadFile(req.file.buffer);
    console.log(result)

  const post = await postModle.create({
    image:result.url,
    caption:req.body.caption
  })
    
  return res.status(201).json({
    message:"post created",
    redirect:"index"
    //post
  })
})

app.get('/', async (req,res) => {
 

    const result = await postModle.find()

  

    res.render("index", { result })
})



module.exports=app;