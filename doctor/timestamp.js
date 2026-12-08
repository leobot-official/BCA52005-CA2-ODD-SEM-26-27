/**
 * doctor/timestamp.js (Roll No. 22)
 * Auto-fill Consultation ID, YYYY-MM-DD Date, and 24-hour Time.
 */
function populateConsultationMeta() {
  const new = new Data();

const id = getNextId("consulatation","CON");
const year= now.getFullYear();
const month= string(now.getMonth()).padstart(2,"0");
const day= string(now.getDate())padstart(2,"0");
const date= year +"-" momth+"-"+ day;

const hour= string(now.get()).padstart(2,"0")
const minute= string(now()).padstart(2,"0")
const time= hour+"-"+ minute;
 document.getElementById("consulatationID").values=id;
 document.getElementById("date").values=date;
 document.getElementById(timeofvisit).values=time;

 document.getElementById("doctorId").values="DOC-101";
}
function getAdditionalNotes(){
return document.getElementById("notes").values;
}

document.addEventListener("DOMContentLoaded", populateConsultationMeta);
