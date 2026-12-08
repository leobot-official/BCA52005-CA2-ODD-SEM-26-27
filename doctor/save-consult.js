/**
 * doctor/save-consult.js (Roll No. 23)
 * Validate non-empty Problem Description and save consultation.
 */
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("consultationForm");
document.getElement.Id("consultationForm");
if(!Form){
console.error("consultationForm not found");
return;
}
Form.addEventListener("submit",function(event){
event.preventDefault();
var consultationId = document.getElementById("consultationId").Value;
var Date = document.getElementById("date").Value;
var timeOfVisit = document.getElementById("timeOfVisit").value;
var DoctorId = document.getElementById("doctorId").value;
var Patient Number = document.getElementById("patientNumber").value.trim();
var Problem Description = document.getElementById("problem").value.trim();
var Additional Notes = document.getElementById("notes").value.trim();

if (Patient Number === ""){
alert ("please enter the patient number");
return;
var patients = get data("patients") || [];
var patient = patients.find(function (p){
return p.patientNumber === patient Number;});
if (!patient){
alert(invalid patient Number");
return;
}
if (problem === ""){
alert("problem Description cannot be empty");
return;
}
if problem.length > 100){
alert ("problem description must not exclude 100 characters");
return;
}

var presriptionNumber = generate prescriptionLink();
var consultation = {
consultationId : consultationId ,
date : date,
timeofvisit :timeofvisit ,
doctorId : doctorId,
patient Number : patient Number,
problem : problem,
problem : problem,
notes : notes,
prescription number : prescription Number,
};
save data("cosultations",consultation);
alert("consultation saved succesfully!");
})
});
