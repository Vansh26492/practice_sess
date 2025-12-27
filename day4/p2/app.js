// const { log } = require('console')
// const os = require('os')

// //Info about user
// const user = os.userInfo()
// console.log(user);

// //methods returns system uptime in seconds
// console.log(`System uptime is ${os.uptime()} in seconds`);

// const currentOs = {
//     name:os.type(),
//     release: os.release(),
//     freemem: os.freemem(),
//     totalMem: os.totalmem()
// }

// console.log(currentOs);

const path = require('path')

console.log(path.sep);

const nature = ['norway','haaland','Jordan','Singer']

const filepath = path.join("/single/","Double","text.txt")
console.log(filepath);

const base = path.basename(filepath)
console.log(base);

const absolute = path.resolve(__dirname,"single","double","text.txt")
console.log(absolute);









