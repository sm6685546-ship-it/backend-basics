function getStudentName(){
    console.log("my name is saima")
}
function getStudentMarks(){
    console.log("got marks 90")
}
function checkResult(marks){
    if(marks<40){
        return "fail"
    }
    else if(marks>40 && marks<70){
        return "pass"
    }
    else{
   return "excellent"
    }
    
}
module.exports={
    getStudentName:getStudentName,
    getStudentMarks:getStudentMarks,
    checkResult:checkResult
}