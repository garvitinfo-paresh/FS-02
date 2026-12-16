// Node JS

// Node.js is a free, open-source, cross-platform JavaScript runtime environment that lets developers create servers, web apps, command line tools and scripts.

// console.log("hello")


// ----------------
//   File System 
// ----------------

// read file

// const fs = require('fs');

// fs.readFile('temp.txt',(err,data)=>{
//     if(err){
//         console.log(err);
//         return;
//     }
//     console.log(`Data : ${data}`);
// });

// sync

// try{
//     let data = fs.readFileSync('temp.txt')
//     console.log(`Data : ${data}`);
// }
// catch(err){
//     console.log(err)
// }

//writefile
// let data = "hello, we are learning node js..."
// fs.writeFile('temp1.txt',data,(err)=>{
//     if(err)
//     {
//         console.log(err);
//         return;
//     }
//     console.log(`data written...`)
// })

// try{
//     fs.writeFileSync('temp2.txt',data)
//     console.log(`data written...`);
// }
// catch(err){
//     console.log(err)
// }

//append file

// fs.appendFile('temp.txt','i am updating temp file...',(err)=>{
//      if(err)
//     {
//         console.log(err);
//         return;
//     }
//     console.log(`data append...`)
// })

// rename file


// fs.rename('temp.txt','test.txt',(err)=>{
//     if(err)
//         console.log(err)    
//     console.log('file renamed...')
// })

// fs.unlink('temp1.txt',(err)=>{
//     if(err)
//         console.log(err)    
//     console.log('file deleted...')
// } )

// fs.stat('test.txt',(err,status)=>{
//     if(err)
//         console.log(err)    
//     console.log(status) 
// })