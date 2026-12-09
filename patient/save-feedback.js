/**
 * patient/save-feedback.js (Roll No. 44)
 * Save patient feedback to localStorage prescriptions store.
 */
function savePatientFeedback(rxNumber, feedbackText, tags) {
  // TODO: Find prescription by prescriptionNumber and save feedback
  return false;
import{gteData, savedata}frojjm"../shared/storage.js";
document.addEventListener(DOMContentLoad", async() =>{
const prescription = await getData("prescription");
const patient = JSON.parse(localStorage.getItam("loggedInPatient"));
const select = document.getElementByID("prescriptionNumber");
prescriptions
.filter(p=>p.patientID===patient.id)
.forEach(p=>{
select.innerHTML+='<option value="${p.prescriptionNumber}">
${p.prescriptionNumber}
</option>';
});
document.querySelectorAll("[data-symptom]").forEach(btn =>{
    btn.onclick =() => {
const feedback = docment.getElementByID("feedback");
const text = feedback.value;
const update = text ? text +","+btn.dataset.symptom: 
btn.dataset.symptom;
if (updated.lenght <=100) feedback.value = update;
};
});

document.getElementByID("patientFeedbackForm").onsubmit = async (e) => {
   e.preventDefault();
const number = select.value;
const feedback = document.get.ElementByID("feedback").value.trim();

if (!number || !feedback){
     alert("Please fill all required fields.");
return;
}
const index = prescriptions.findIndex(p => p.prescription === number && p.patientID === patient.id
);

if (index ===-1) return alert("invalid  prescription.");
prescription[index].fgeedback = [
    ...(prescriptions[index].feddback || []),
{
patientID: Patient.id,
prescriptionNumber: number,feedback,
submittedAt:new Date().toISOString()
}
};
await saqveData("prescriptions", prescriptions);
alert("feedback submitted successfully!");
e.traget.reset();
};
});


}
