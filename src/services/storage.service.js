const {ImageKit} =require('@imagekit/nodejs')

const key=process.env.PRIVATE_KEY;

const imageKit = new ImageKit({

   

    privateKey:key
})


async function  uploadFile(buffer) {
    
 const result=    await  imageKit.files.upload({
     file:buffer.toString("base64"),
    fileName:"image.jpg"



 })
  
    return result;
}


module.exports=uploadFile;