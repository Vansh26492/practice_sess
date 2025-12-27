//Callback async

// function one(call_two){
//     console.log("Step 1 is done calling step 2");
//     call_two();
// }

// function two(){
//     console.log("Step 2");
// }

// one(two);

// fs.writeFile(file, data[, options], callback)
const fs = require('fs')

// fs.writeFile("output.txt","Hey vansh nice you are working on yourself", function(err){
//     if(err) {
//         console.log("Error occured")
//     }
//     else console.log("File created")
// })
// fs.appendFile("output.txt"," Okay you gone so far, the pain in your eyes is gone ", function(err){
//     if(err) {
//         console.log("Error occured")
//     }
//     else console.log("File created")
// })

// fs.rename("output.txt","newout.txt",function(err){
//     if(err) console.error("error")
//     else console.log("Done✅")
// })

// fs.copyFile("newout.txt","./Copy2/copy1.txt",function(err){
//     if(err) console.error(err.message);
//     else console.log("Done")
// })
// fs.unlink("./Copy/copy1.txt",function(err){
//     if(err) console.log("error");
//     else console.log("Done")
// })
// fs.unlink("./Copy/copy.txt",function(err){
//     if(err) console.log("error");
//     else console.log("Done")
// })

fs.rm("./Copy",{recursive : true}, function(err){
       if(err) console.log("error");
    else console.log("Done")
})
