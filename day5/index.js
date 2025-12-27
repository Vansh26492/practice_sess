const {readFile , writeFile} = require('fs')
const os = require('os')

console.log("start");

readFile("./content/subfolder/second.txt",'utf8', (err,result)=>{
    if(err) {
        console.log('Error found');
        console.log(err);
        return
    }
    const first = result;
    readFile("./content/subfolder/text.txt",'utf8', function(err,result){
            if(err) {
        console.log('Error found');
        console.log(err);
        return
    }
    const second = result;
    writeFile("./final.txt",`Final result : ${first} ${second}`,(err,result)=>{
          if(err) {
        console.log('Error found');
        console.log(err);
        return
    }
     console.log("Done with this task");
     
    })
    })
})
console.log("Starting a new task");

console.log("System uptime  : " + os.type());


