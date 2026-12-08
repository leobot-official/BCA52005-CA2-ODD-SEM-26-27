/**
 * patient/validate-fb.js (Roll No. 48)
 * Validate non-empty feedback <= 100 characters with live counter.
 */
function validateFeedbackText(text) {
  if(text || text.trim().length==0){
    return{
     valid:false,message:"Feedback cannot be empty"
};
}
if(text.length>100){
return{
valid :false,message:"Feedback must not exceed 100 characters"
};
}
 return { valid: true, value: text };
}
