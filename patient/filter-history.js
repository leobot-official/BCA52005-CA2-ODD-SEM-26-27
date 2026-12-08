/**
 * patient/filter-history.js (Roll No. 39)
 * Filter consultation history by Doctor name or Date.
 */
function filterPatientConsultations(consults, doctors, query) {
  // TODO: Filter consults by doctor name, date, or problem
  return consults;
}
if (!query === query.trim() === ""){
return consults;
const search = query.toLowercase().trim();
return consults.filter(consult=>{
const doct = doctor.Find (doc=>doc.docID === Consult . doctor ID);
Const doctorName =doctor ? doctorname:'';
return(
doctorname . toLowercase().include(search)||
string (consult.date||"")toLowercase().include(search)||
string (consult.problem||"")toLowercase().include(search)||
);
});
}
