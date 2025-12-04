function getUserDetails(id) {
    return new Promise((resolve, reject) => {
       setTimeout(() => {
        resolve({userroll:"36"})
       }, 1000);
    })
};
const myfun=async()=>{
    console.log("123")
    const result=await getUserDetails("id-101");
    console.log("result:",result);
    console.log("456")
};
myfun();