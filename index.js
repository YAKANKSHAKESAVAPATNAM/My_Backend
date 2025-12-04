//Functions
function SayHello(name){
    console.log("hello "+name)
}
SayHello("yakanksha");

//Arrow function
const greet=()=>{
    console.log("hello from arrow function");
}
greet();
//Objects
let personone={
    name:'yakanksha',
    age:'20'
}
let persontwo={
    name:'kunal',
    age:'22'
}
// console.log(personone.name);
// console.log(persontwo.name);

const persononeName=personone.name;
const persononeAge=personone.age;
console.log(persononeName,persononeAge);

const persontwoName=persontwo.name;
const persontwoAge=persontwo.age;
console.log(persontwoName,persontwoAge);

//Destructuring
const {name,age}=personone;
console.log(name,age);

//Promises
//Syntax
new Promise((resolve,reject)=>{
    //async code/
    //resolve("success");-->if success
    //reject("error");-->if error
});


//async
setTimeout(()=>{
    console.log("async code executed");
},3000);
console.log("hi hello bye");


function preparefood(){
    setTimeout(()=>{
        console.log("food is prepared");
    },3000);
}
function eatfood(){
    setTimeout(()=>{
        console.log("eating food");
    },2000);
    
}
function gotobed(){
    setTimeout(()=>{
        console.log("going to bed");
    },1000);
    
}
preparefood();
eatfood();
gotobed();

//NESTED CALLBACK HELL

function preparefood(CALLBACK){
    setTimeout(()=>{
        console.log("food is prepared");
        CALLBACK();
    },3000);
}
function eatfood(CALLBACK){
    setTimeout(()=>{
        console.log("eating food");
        CALLBACK();
    },2000);
    
}
function gotobed(){
    setTimeout(()=>{
        console.log("going to bed");
    },1000);
    
}
preparefood(()=>{
    eatfood(()=>{
        gotobed();
    });
});
