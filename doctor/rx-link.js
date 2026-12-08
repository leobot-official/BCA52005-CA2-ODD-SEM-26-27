/**
 * doctor/rx-link.js (Roll No. 24)
 * Generate a unique Prescription Number link after saving a consultation.
 */
function generatePrescriptionLink(consultationId, patientNumber, doctorId) {
  // TODO: Generate RX ID and render link into #rxLinkContainer
}
(functin(){
"use strict";
if(!consultation){
alert("consultation details was missing.");
return;
}
const consultationId=consultation.consultationId;
const consultationPatientNumber=consultation.patientNumber;
const consultationdoctorId=consultation.doctorId;
if(!consultation || !patientNumber || !doctorId){
alert("Invalid consultation details.");
return;
}
let perscriptions = getdata("Perscriptions")||[];
if(!Array.isArray(pescriptions)){
perscriptions=[];
}
let existing=perscriptions.find(p=>p.consultation
);
let perscriptionNumber;
if(existing){
perscriptionNumbet=existing.perscriptinNumberl
}else{
let maxNumber=100;
perscription.forEach(p=>{
const match=string(p.perscriptionNumber ||"").match(/RX-(\d+)$/);
if(match){
maxNumber=Math.max(maxNumber,Number(match[1])
);
}
});
prescriptionNumber="RX-"+(maxNumber+1);
const prescription={
prescriptionNumber:prescriptionNumber,
consultationId:consultationId,
patientNumber:patientNumber,
doctor:doctorId};
perscription.push(perscription);
saveData("prescriptions",prescriptions);
}
const url=new URL("../prescription.html",window.location.href);
url.searchParam.set("rx', prescriptionNumber);
url.searchParms.set("con",consultationId);
url.searchParams.et("doc',doctorId);
let linkcontainer=document.getElementById("prescriptionLink"
);
if(!linkContainer){
linkcontainer=document.creatElement("div");
linkcontainer.Id='perscriptionLink";
document.body.appendchild(linkcontainer);
}
linkcontainer.innerHTML="";
constlink=document.createElement("a");
link.href=url.href;
link.textContent="view prescription:"+prescriptionNumber;
link.target="_blank";
linkContainer.appendchild(link);
return prescriptionNumber;
};
})();

