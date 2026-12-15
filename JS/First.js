// JS - loosely typed / not strict
// REPL -A REPL (Read–Eval–Print Loop) is a simple, interactive programming environment that takes a single user command, evaluates it, prints the result, and loops back to wait for the next input

// console.log("1.Hello")
// console.log("2.Hello")
// console.log("3.Hello")
// console.log("4.Hello")
// console.log("5.Hello")

// console.log(1+3)
// console.log(0.1 + 0.3)
// console.log(10%3)

// console.log(typeof(1))

// console.log(typeof(true))
// console.log(true)
// console.log(true+0.5)

// console.log(typeof(10))
// console.log(typeof('10'))
// console.log('10' + 10)

// console.log('10' - 10)
// console.log('10' * 10)
// console.log('10' / 10)

// console.log('10' + '10')
// console.log('10' * '10')
// console.log('10' / '10')

// console.log(typeof('10'))  //true - false
// console.log(typeof('true'))  //true - false
// console.log('true'+10)  //true - false
// console.log('true'-10)
// console.log('true'*10)
// console.log('true'/10) //NaN - Not a Number

// console.log(typeof(NaN))

// console.log('2500'/'10') //NaN - Not a Number
// console.log('2500'/'ten') //NaN - Not a Number

// ----
// 21-11-2026
// ----

// variable  - is an identifier that can store information
// -- variable is identifier
//  identifier is not variable

// int a;
// int a = 10 ;

// variable can be declare in js using 'var' , 'let', 'const'

// var x;
// var y =10;
// var z =20;

// console.log(y+z);
// x=y+z;
// console.log(x);
// console.log(typeof(x));

// console.log(y+z);

// String in JS

// using  singlequote ''
// using  doublequote ""
// using  backtick `` -> use in paragraph - Template literal

// var str1 = "hello, we `are learning` JS,                  'JS is an amzing language' for development."
// var str2 = `hello, we are "learning" JS,
// 'JS is an amzing language'
// for development.`
// console.log(str1)
// console.log(str2)

// console.log("x = ${y+z}")
// console.log('x = ${y+z}')
// console.log(`x = ${y+z}`)

// var x;
// console.log(x) //undefined

// ----------- Data Type -----------

// console.log(typeof "Hello")          // String
// console.log(typeof 100)              //number
// console.log(typeof 100.50)           //number
// console.log(typeof true)             //number
// console.log(typeof undefined)        //number
// console.log(typeof null)             //object
// console.log(typeof [])               //object
// console.log(typeof (()=>{}))         //function
// console.log(typeof {})               //object
// console.log(typeof NaN)              //Number
// console.log(typeof 100373289478957437528534752938724)                  //number
// console.log(typeof 100373289478957437528534752938724n)                  //bigint

// 'var' , 'let', 'const

// var x=10;
// {
//     var x=20;
//     console.log(x)
// }
// console.log(x)
//
// let x=10;
// {
//     let x=20;
//     console.log(x)
// }
// console.log(x)

// --------------

// var x=10;
// var x=20;

// console.log(x);

// let x=10;
// let x=20;

// console.log(x);

// --------------

// console.log(x)
// var  x;
// x=10

// console.log(x)
// let  x;
// x=10 // Cannot access 'x' before initialization

// ------------------

// let - const

// const X_CONST = 100;
// X_CONST = 101; //Assignment to constant variable.
// console.log(X_CONST)

// ------------------------
// null, NaN, undefined

// let x = 10;
// let y = '10';
// console.log(x==y)
// console.log(x===y)

// console.log(typeof undefined) //
// console.log(typeof null)      // empty
// console.log(typeof NaN)       //

// console.log(undefined ==undefined) //t
// console.log(undefined ===undefined) //t

// console.log(undefined == null)  //t
// console.log(undefined === null) //f

// console.log(undefined ==  NaN)   //f
// console.log(undefined === NaN)   //f

// console.log(null == null)   //t
// console.log(null === null)  //t

// console.log(null == NaN)  //f
// console.log(null === NaN) //f

// console.log(NaN == NaN)     //f
// console.log(NaN  === NaN)   //f

// ----------
// 23-11-2026
// ----------

// Array - The Array object, as with arrays in other programming languages, enables storing a collection of multiple items under a single variable name.

// []
// index start from 0

// let arr  = [];

// console.log(typeof arr);
// console.log(arr);

// let arr1  = [1,2,'three',4.0,5.0,'six','SEVEN',8,9,'TEN'];
// console.log(arr1);
// console.log(arr1[0]);
// console.log(arr1[3]);
// console.log(typeof arr1[3]);
// console.log(typeof arr1[5]);

// console.log(arr1.length); //length - property

// let arr1  = [10,20,30,40,50,60,70];

// console.log(arr1)
// console.log(arr1.length)

// console.log(arr1[9])
// arr1[9] = 100
// arr1[90] = 1000

// arr1[7] = undefined;
// console.log(arr1)
// console.log(arr1[7]==arr1[8])
// console.log(arr1[7]===arr1[8])
// console.log(arr1.length)

// arr1['10'] = 100
// arr1['a'] = 121
// arr1['b'] = 131
// console.log(arr1['b'])
// console.log(arr1)
// console.log(arr1.length)

//
// let arr1 = [];

// for(let i=0;i<10;i++)
// {
//     arr1[i] = i*10+10
// }

// console.log(arr1[9])
// console.log(arr1[-3])

// -------------------------------------
//           array function
// -------------------------------------

// insert ->    push()  insert - Rear     unshift() insert - Front

// delete ->    pop()       shift()

// let arr1  = [30,40,50,60,70];

// push()
// push(element1)
// push(element1, element2)
// push(element1, element2, /* …, */ elementN)

// console.log(arr1)
// arr1.push() //no change
// arr1.push(80)
// arr1.push(90)
// arr1.push(80,90)
// arr1.push(80,90,100)

// arr1.unshift(20)
// arr1.unshift(10)
// arr1.unshift(10,20)
// console.log(arr1)

// console.log(arr1)
// arr1.pop()
// arr1.pop()
// arr1.shift()
// arr1.shift()
// console.log(arr1)

// -------
// delete - property
// -------

// let arr1  = [30,40,50,60,70];
// console.log(arr1)
// console.log(arr1.length)

// delete arr1[0]
// delete arr1[1]

// console.log(arr1)
// console.log(arr1.length)

//delete never realese memory of deleted element

// ------------------
// IMP - 24-11-2026
// ------------------

// let arr1 = [100]

// console.log(typeof([]));
// console.log(typeof(" "));

// console.log(arr1);

// console.log(false == " ")
// console.log([] == " ") //object empty - null
// console.log(0 == " ")
// console.log([] == 0 )
// console.log([] == false )

// console.log( 0 == "0" )
// console.log([] == 0 )

// console.log([] == "0" )

// ---------------------

// let arr1 = [0];

// console.log(arr1[0] == " ")
// console.log(0 == " ")

// console.log(arr1[0] === " ")
// console.log(arr1[0] === " ")

// ----------------------------------------
// splice
// ----------------------------------------
// The splice() method of Array instances changes the contents of an array by removing or replacing existing elements and/or adding new elements in place.

// splice(start)
// splice(start, deleteCount)
// splice(start, deleteCount, item1)
// splice(start, deleteCount, item1, item2)
// splice(start, deleteCount, item1, item2, /* …, */ itemN)

// -->
//  0   1   2   3   4   5   6   7   8   9
//  10  20  30  40  50  60  70  80  90  100
//  -10 -9  -8  -7  -6  -5  -4  -3  -2  -1

// let arr1 = [10,  20,  30,  40,  50,  60,  70,  80,  90,  100];

// console.log(arr1);
// arr1.splice(5)
// arr1.splice(8)
// arr1.splice(2)
// arr1.splice(-3)
// arr1.splice(-8)

// arr1.splice(3,2)
// arr1.splice(5,3)
// arr1.splice(-4,3)
// arr1.splice(-9,8)
// arr1.splice(-9,-1)

// arr1.splice(2,3,101)
// let arr2 = arr1.splice(2,3,101,201,301,401)

// console.log(arr1);
// console.log(arr2);
// ---------------------

// ----------------------------------------
// slice
// ----------------------------------------

// The slice() method of Array instances returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included) where start and end represent the index of items in that array. The original array will not be modified.

// slice()
// slice(start)
// slice(start, end)

// let arr = [10,  20,  30,  40,  50,  60,  70,  80,  90,  100];

//Deep Copy
// // let arr1 = arr;  ///aliasing --
// // let arr2 = arr;

//Shallow Copy
// let arr1 = [...arr];
// let arr2 = [...arr];

// let arr1 = arr.slice()
// let arr2 = arr.slice()

// console.log(`--------Befor-----------`)
// console.log(`OGArray : ${arr}`)
// console.log(`Array 1 : ${arr1}`)
// console.log(`Array 2 : ${arr2}`)

// arr1.pop();
// arr1.pop();
// arr2.push(1000);
// arr2.push(2000);
// arr2.push(3000);

// console.log(`--------After-----------`)
// console.log(`OGArray : ${arr}`)
// console.log(`Array 1 : ${arr1}`)
// console.log(`Array 2 : ${arr2}`)

// let arr = [10,  20,  30,  40,  50,  60,  70,  80,  90,  100];

// let arr1 = [];
// console.log(`OGArray : ${arr}`)
// arr1  = arr.slice(2)
// arr1  = arr.slice(5)
// arr1  = arr.slice(2,8)
// arr1  = arr.slice(2,-2)
// arr1  = arr.slice(-7,7)
// console.log(`Array 1 : ${arr1}`)

// ------------------
// function
// ------------------

// bussiness logic
// from ES 13 there are following type of functions

// 1) named function
// 2) *anonymous function (arrow function)
// 3) *rest parameter in function
// 4) default parameter  in function
// 5) optional parameter  in function
// --- adv.
// 6) generators
// 6) constructor
// 6) IIFE - (Immediate Invokable Function Expression)

// 1) named function
// the fuction with the particular name called as named function

// function defination
// function calling

// function defination
// ------------------------

// function fun-name(arg1,arg2,arg3,...,argn)
// {
//  business logic
//  return
// }

// function calling
// ------------------
// fun-name(param1,param2,param3,...,paramn)

// console.log("1")
// function myFunc()
// {
//     console.log("2")
//     console.log("Hello, this is my Function..")
//     console.log("3")
// }
// console.log("4")
// myFunc()
// // myFunc()
// // myFunc()
// console.log("5")

// console.log("1")
// function myFunc()
// {
//     console.log("2")
//     return "Hello, this is my Function..";
//     // console.log("3")
// }
// console.log("3")
// console.log(myFunc())
// console.log("4")

// simple interest
// palindrom number
// total  1 to 10
// string reverse
// armstrong no.

// --------------
// 27-11-2026
// --------------

// let a=10,b=20;
// function doSum()
// {
//     console.log(a+b)
// }
// doSum()
// let a=100,b=200;
// function doSum(a,b)
// {
//     // console.log(a+b)
//     return a+b;
// }
// // doSum(10,20)
// console.log(doSum(10,20))

// ------------------------------------------

// function funcOne(arg1,arg2,arg3)
// {
//     console.log(`${arg1} - ${arg2} - ${arg3}`)
// }
// funcOne("ReactJS","Node JS","MongoDB");
// funcOne("ReactJS","Node JS");
// funcOne();
// funcOne(null);
// funcOne("",'',"");

// let  funcTwo  = function ()
// {
//     console.log(`inside funcTwo ...`)
//     return "Hello-2";
// }
// let  funcOne  = function (xyz)
// {
//     console.log("inside func_1")
//     // console.log(`funcOne Called...- ${xyz}`)
//     return xyz;
// }
// console.log(typeof funcOne)
// console.log(funcOne)
// test("Hello")
// console.log(test)
// funcOne("fine")
// console.log(funcTwo)
// console.log(funcOne(funcTwo()))
// console.log(funcOne(funcTwo()))

// let x = funcOne(funcTwo());
// console.log(x)

// ----------------------------

// function doSquare(x)
// {
//     return x*x;
// }
// function doCube(y)
// {
//     return y*y*y;
// }

// function myFunc(a,b){
//     return a+b;
// }

// // console.log( myFunc(doSquare(2),doCube(3)))
// console.log( myFunc(doSquare,doCube))

// ----------------------------
// 30-11-2026
// ----------------------------

// console.log(()=>{}) //[Function (anonymous)]

// function myFunc(arg){
//     // console.log(arg())
//     return arg;
// }

// // myFunc(()=>{return "Hello"})
// console.log( myFunc(()=>{return "Hello"})())

// console.log("start")
// function myFunc1(arg)
// {
//     console.log("inside myFunc1...")
//     // console.log(typeof arg);
//     return arg;
// }
// function myFunc(arg)
// {
//     console.log("inside myFunc...")
//     return myFunc1(arg)
// }
// console.log("Call : ")
// console.log( myFunc(() => {return "Hello"})()) // function as an argument
// console.log("end")
// myFunc("hello") // function as an argument

// function myFunc2(arg2)
// {
//       return arg2();
// }
// function myFunc(arg)
// {
//       // console.log(arg());
//       return arg;
// }
// myFunc(() => {})
// console.log(myFunc2(myFunc(() => {return "Hello, I am anonymous function"})))

// function func1(arg)
// {
//       return arg;
// }
// function func(arg)
// {
//       return func1(arg);
// }
// console.log(func(()=>{return "hello"})())

//---------------
//  02-12-2026
//---------------
// arrow function

// function fun_one()
// {
//       return "Function-one"

// }
// console.log(fun_one())

// let  fun_one = ()=>{
//       return "Function-one"
// }
// console.log(fun_one())

// let doSquare = x => x*x
// console.log(doSquare(5));

// let doSum=(x,y) => x+y
// console.log(doSum(10,20));

// -------------

// let fun_one=()=>{
//       return ()=>{
//             return ()=>{
//                   return "Hello"
//             }
//       }
// }
// console.log(fun_one()()())

// fun_one -> [Function: fun_one]
// fun_one() -> [Function: fun_one] - called -> return ano. function

// ------------------

// let fun_one=(arg1,arg2,arg3)=>{
//       console.log(arg1(),arg2(),arg3())
// }
// fun_one(
//       ()=>"hello_1",
//       ()=>"hello_2",
//       ()=>"hello_3"
// )

// default parameter function
// ------------------

// function funcOne(arg1,arg2,arg3="pram3")
// {
//     console.log(arg1,arg2,arg3)
// }
// funcOne("ReactJS","Node JS","MongoDB");
// funcOne("ReactJS","Node JS");
// funcOne();
// funcOne("tests","newtest");
// funcOne(null);
// funcOne("",'',"");

// rest parameter function
// ------------------
// es6
// hold/store more than one value in single argument
// ... called spread opertor
// * only one spread operatoe can use per function
// * A rest parameter must be last in a parameter list.

// function fun_one(arg1,...arg)
// {
//       console.log(arg1,arg)
// }
// fun_one("hello_1","hello_2","hello_3")
// fun_one("hello_1")
// fun_one("hello_1")
// fun_one("one",2,3.0,4,5,6)
// fun_one("one",2,3.0,4,5,6)

// function fun_one(...arg,arg1)
// {
//       console.log(arg1,arg)
// }
// fun_one("hello_1","hello_2","hello_3")

// function fun_one(...arg,...arg1)
// {
//       console.log(arg1,arg)
// }
// fun_one("hello_1","hello_2","hello_3")

// IIFE - Immediate Invocable  function expression
// ------------------
// ES 9
//

// ((arg1,arg2)=>{
//       console.log(arg1,arg2)
// })("hello1")

// ((arg1,arg2)=>{
//       console.log(arg1,arg2)
// })(()=>{})

// 03-12-2026

// A callback function is a function passed as an argument into another function, which then invokes it inside its body to complete a task or action

// Synchronous Code Example
// -----------------------------
// console.log(" I ");

// console.log(" eat ");

// console.log(" Ice Cream ");

// Asynchronous Code Example
// console.log("I");

// // This will be shown after 2 seconds

// setTimeout(()=>{
//   console.log("eat");
// },2000)

// console.log("Ice Cream")
// -----------

// let stocks = {
//   Fruits: ["strawberry", "grapes", "banana", "apple"],
//   liquid: ["water", "ice"],
//   holder: ["cone", "cup", "stick"],
//   toppings: ["chocolate", "peanuts"],
// };

// let order = (call_production) =>{
//     console.log("Order placed. Please call production")
//     call_production();
// };

// let production = () =>{
//     console.log("Production has started")
// };

// order(production);

// let order = (fruit_name, call_production) => {
//   setTimeout(function () {
//     console.log(`${stocks.Fruits[fruit_name]} was selected`);
//     call_production();
//   }, 2000);
// };
// let production = () => {
//   setTimeout(() => {
//     console.log("production has started");
//     setTimeout(() => {
//       console.log("Fruits chopped...");
//       setTimeout(() => {
//         console.log("Add Water and ICE...");
//         setTimeout(() => {
//           console.log("Start the machine");
//           setTimeout(() => {
//             console.log(`Ice cream placed on ${stocks.holder[1]}`);
//             setTimeout(() => {
//               console.log(`${stocks.toppings[0]} as toppings`);
//               setTimeout(() => {
//                 console.log("Enjoy!.. ICE - Creame");
//               }, 1000);
//             }, 1000);
//           }, 2000);
//         }, 1000);
//       }, 1000);
//     }, 2000);
//   }, 0);
// };
// order(0, production);

// --------------------
// 08-12-2026
// --------------------

// let myPromise =  new Promise((res,rej)=>{

// });
// console.log(myPromise);

// //let prom = new Promise((resolve, reject) => {
//   let num= 10 + 100;
//   if (num === 20) {
//     resolve("This resolve should come in the then block");
//   } else {
//     reject("This reject should come in the catch block");
//   }
// });
// prom
//   .then((msg) => console.log("then block -->", msg))
//   .catch((msg) => console.log("catch block -->", msg));

// let is_shop_open = false;

// let order = ( time, work ) => {
//   return new Promise( ( resolve, reject )=>{
//     if( is_shop_open ){
//       resolve( )
//     }
//     else{
//       reject( console.log("Our shop is closed") )
//     }
//   })
// }

// let order = (time, work) => {
//   return new Promise((resolve, reject) => {
//     if (is_shop_open) {
//       setTimeout(() => {
//         resolve(work());
//       }, time);
//     } else {
//       reject(console.log("Our shop is closed"));
//     }
//   });
// };
// order(2000, () => console.log(`${stocks.Fruits[0]} was selected`))
// .then(() => {
//   return order(0, () => console.log("production has started"));
// })
// // step 3
// .then(()=>{
//   return order(2000, ()=>console.log("Fruit has been chopped"))
// })
// // step 4
// .then(()=>{
//   return order(1000, ()=>console.log(`${stocks.liquid[0]} and ${stocks.liquid[1]} added`))
// })
// .then(()=>{
//   return order(1000, ()=>console.log("start the machine"))
// })
// // step 7
// .then(()=>{
//   return order(3000, ()=>console.log(`${stocks.toppings[0]} as toppings`))
// })
// // Step 8
// .then(()=>{
//   return order(2000, ()=>console.log("Serve Ice Cream"))
// })
// .catch(()=>{
//   console.log("Customer left")
// })
// .finally(()=>{
//   console.log("end of day")
// })




// let prom = new Promise((resolve, reject) => {
//   let num= 10 + 100;
//   if (num === 20) {
//     resolve("This resolve should come in the then block");
//   } else {
//     reject("This reject should come in the catch block");
//   }
// });

// prom
//   .then((msg) => console.log("then block -->", msg))
//   .catch((msg) => console.log("catch block -->", msg));


// async function test()
// {
//   return "myPromise";
// }
// // console.log(test())
// test().then

// function myTest()
// {
//   return new Promise((resolve)=>{
//     setTimeout(()=>{
//       resolve("mytest func. promise resolve")
//     },1000)
//   })
// }
// async function test()
// {
//   console.log("start...")
//   let newTets = await myTest()
//   console.log(newTets)
// }
// // console.log(test())
// test()






// async function kitchen(){
//    try{

// // time taken to perform this 1 task
//      await time(2000)
//      console.log(`${stocks.Fruits[0]} was selected`)
//    }

//    catch(error){
//      console.log("Customer left", error)
//    }

//    finally{
//       console.log("Day ended, shop closed")
//     }
// }

// // Trigger
// kitchen();

// 09-12-2026


// let is_shop_open = true;
// function time(ms) {
//    return new Promise( (resolve, reject) => {
//       if(is_shop_open){
//          setTimeout(resolve,ms);
//       }
//       else{
//          reject(console.log("Shop is closed"))
//       }
//     });
// }
// async function kitchen(){
//    try{
//      await time(2000)
//      console.log(`${stocks.Fruits[0]} was selected`)
//    }
//    catch(error){
//      console.log("Customer left", error)
//    }
//    finally{
//       console.log("Day ended, shop closed")
//     }
// }
// // Trigger
// kitchen();

// https://www.freecodecamp.org/news/javascript-async-await-tutorial-learn-callbacks-promises-async-await-by-making-icecream/

// for loop
// for..of , for...in, 
// forEach


//array
// const array = ["a", "b", "c"];
// const array = ["a", 10,200.25, "c"];

// for (let element of array) {
//   console.log(element);
// }

// const iterable = [10, 20, 30];
// let total=0;
// for (let value of iterable) {
//   total += value;
// }
// console.log(total);

// for in
// The JavaScript for-in loops through the enumerable properties of an object

//object
// const object = { a: 1, b: 2, c: 3 };

// for (const property in object) {
//   console.log(`${property}: ${object[property]}`);
// }

// const obj = { a: 1, b: 2, c: 3 };

// for (const prop in obj) {
//   console.log(`obj.${prop} = ${obj[prop]}`);
// }

// const array = { a: 1, b: 2, c: 3 };
// for (let element of array) {
//   console.log(element);
// }


// const obj = [10, 20, 30];
// for (const prop in obj) {
//   console.log(`obj.${prop} = ${obj[prop]}`);
// }


// let obj = [10,20,30]
// obj['a'] = 100;

// for (const prop in obj) {
//   console.log(`obj.${prop} = ${obj[prop]}`);
// }
// for (const prop of obj) {
//   console.log(`${prop}`);
// }

// ---

// obj.forEach((obj)=>{
//    console.log(obj)
// })
// obj.forEach((element,index)=>{
//    console.log(`${element} - ${index}`)
// })
// obj.forEach((element,index,obj)=>{
//    console.log(`${element} - ${index} - ${obj}`)
// })

// console.log(arr.length)

//11-12-2026

// const numbers = [1, 2, 3, 4];
// let doSquare = (num)=>{
//   return num*num*num
// }
// console.log(doSquare(5))

// let newArr = numbers.map(num=>num*num)
// let newArr = numbers.map((num)=>doSquare(num))
// let newArr = numbers.map((num)=>doSquare(num))
// console.log(newArr)

// const numbers = ["1", "2", "3", "4"];
// // console.log(numbers)
// // let newArrStr = numbers.map((num)=>{return parseInt(num)})
// let newArrStr = ["1", "2", "3", "4"].map((num)=>{return parseInt(num)})
// console.log(newArrStr)

// const doubled = numbers.map(num => num * 2);

// console.log(doubled); // [2, 4, 6, 8]

// const words = ["spray", "elite", "exuberant", "destruction", "present"];

// const result = words.filter((word) => word.length > 6);

// console.log(result);

// function isBigEnough(value) {
//   return value >= 10;
// }


// let doSquare = (num)=>{
//   return num*num*num
// }
// // const filtered = [12, 5, 8, 130, 44].filter(isBigEnough);
// const filtered = [12, 5, 8, 130, 44].filter(doSquare);
// console.log(filtered)

// const array = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

// function isPrime(n) {
//   if (n < 2) {
//     return false;
//   }
//   if (n % 2 === 0) {
//     return n === 2;
//   }
//   for (let factor = 3; factor * factor <= n; factor += 2) {
//     if (n % factor === 0) {
//       return false;
//     }
//   }
//   return true;
// }

// console.log(array.filter(isPrime)); // [2, 3, 5, 7, 11, 13]

// const array = [1, 2, 3, 4,5,6,7,8];

// // 0 + 1 + 2 + 3 + 4
// const initialValue = 0;
// // const sumWithInitial = array.reduce(
// //   // (accumulator, currentValue) => {console.log(`acc - ${accumulator} | curr - ${currentValue}`)}
// //    (accumulator, currentValue) => {accumulator + currentValue},
// //   initialValue,
// //   console.log(`acc - ${accumulator} | curr - ${currentValue}`)
// // );
// const sumWithInitial = array.reduce(
//    (accumulator, currentValue) => {
//    console.log(`acc - ${accumulator} | curr - ${currentValue}`) 
//     return accumulator + currentValue},
//   initialValue,
// );

// console.log(sumWithInitial);
// // Expected output: 10


// 15-12-2026
// call, apply, bind
// this  

// const human = {
//     name:"aarjav",
//     hobby:"cricket",
//     work(){
//        console.log(`hello i am ${this.name}, i am a professor.. `); 
//     }
// }
// human.work()


// let objName = {
//     name:"Kridav"
// }

// const human = {
//     name:"aarjav",
//     hobby:"cricket",
//     work(myWork){
//        console.log(`hello i am ${this.name}, i am a ${myWork}.. `); 
//     }
// }
// // human.work()
// human.work.call(objName,"cricket")

// ---------------

// let objName = {
//     name:"Kridav"
// }
// const human = {
//     name:"aarjav",
//     hobby:"cricket",
//     work(...myWork){
//        console.log(`hello i am ${this.name}, i am a ${myWork}.. `); 
//     }
// }
// // human.work()
// human.work.apply(objName,["cricket"])


// function addUp(){
//         //Using arguments to capture the arbitrary number of inputs
//     const args = Array.from(arguments); 
//     console.log(args)
//     this.x = args.reduce((prev, curr) => prev + curr, 0);
//     console.log("this.x = ", this.x);
// }

// function driverFunc(){
//     const obj = {
//         inps: [1,2,3,4,5,6]
//     }
//     addUp.apply(obj, obj.inps);
// }
// driverFunc();

// let objName = {
//     name:"Kridav"
// }
// const human = {
//     name:"aarjav",
//     hobby:"cricket",
//     work(...myWork){
//        console.log(`hello i am ${this.name}, i am a ${myWork}.. `); 
//     }
// }
// // human.work()
// // human.work.call(objName,"cricket")

// let test = human.work.bind(objName,"cricket")
// test()