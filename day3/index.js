const fs = require('fs')

// fs.mkdir("myfolder",function(err){
//     if(err) console.error("Error in your file")
//         else {
//       console.log("Done")
//     }
// })

// fs.writeFile("mainfile.txt","Making a file of Day 3",function(err){
//      if(err) console.error("Error in your file")
//         else {
//       console.log("Done")
//     }
// })
// fs.copyFile("mainfile.txt","./myfolder/copy.txt",function(err){
//      if(err) console.error("Error in your file")
//         else {
//       console.log("Done")
//     }
// })

// fs.readFile("./myfolder/copy.txt",'utf8',function(err,data){
//      if(err) console.error("Error in your file")
//         else {
//       console.log("Done")
//     }
//     console.log("file data : "+ data)
// })

fs.readdir("./myfolder",function(err,files){
     if(err) console.error("Error in your file")
        else {
      console.log("Done")
    }
    console.log("files : "+ files)
})