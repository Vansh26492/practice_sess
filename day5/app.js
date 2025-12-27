const {readFileSync, writeFileSync} = require('fs')
console.log("start");

const first = readFileSync('./content/subfolder/text.txt','utf8')
const second = readFileSync('./content/subfolder/second.txt','utf8')


console.log(first,second);
writeFileSync(
    './content/subfolder/second.txt'," erling haaland is the best duo for mancity" , {flag : 'a'}
)
console.log("Done this task");
console.log("Starting off with new task");



