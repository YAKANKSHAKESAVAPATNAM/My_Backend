function getUserDetails(id,getUserSubjects){
    console.log("Getting the user details...", id);
    getUserSubjects({userId:"36"})

};
function getUserSubjects(UserRoll, getUserMarks){
    console.log("Getting the user subjects...", UserRoll);
    getUserMarks({subjectId:"hin-101"})
};
function getUserMarks(subjectId){
    console.log("Getting the user marks...", subjectId);
}

const MyPromises=new Promise((resolve,reject)=>{
    if(true){
        resolve("success ");
    }else{
        reject("error ");
    }
});
MyPromises.then((result)=>console.log("result:",result)).catch((error)=>console.log("error:",error));




//SETUP BAKCEND
//npm init -->TO START BACKEND 
