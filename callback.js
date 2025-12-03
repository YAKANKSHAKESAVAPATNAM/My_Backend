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
getUserDetails("36",function(UserRoll){
    getUserSubjects(UserRoll, function(subjectId){
        getUserMarks(subjectId)
    })
});