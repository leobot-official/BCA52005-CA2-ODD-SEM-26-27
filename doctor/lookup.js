/**
 * doctor/lookup.js (Roll No. 20)
 * Fetch Patient Name & Age by Patient ID.
 */
function lookupPatientById(patientId) {
const patients = getData('patients')||[];
if(! patientid || ! patient.trim()){
return null;
}
Const id = patientid.trim().toUpperCase();
const patient = patient.find( p=> p.patient Number.toUppercase()===id);
if (patient){
return{
patient Number; patient.patient Number,
name: patient.name,
age: patient.age,
type: patient.type,
};
}
return null;
}
  // TODO: Find patient in getData("patients") and update #patientLookupResult
}
