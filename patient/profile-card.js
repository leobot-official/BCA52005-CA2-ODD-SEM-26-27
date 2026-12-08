(function(){
 var container=document.getElementById("patientProfileCard");
 if(!container)return;
 var patients=getData("patients") || [];
 if (patients.length===0) {
  container.innerHTML='<div class="pat-profile-card">No patient found</div>';
  return;
}
var p = patients[patients.length - 1];
var status = p.type === "IN" ? "IN (Inpatient)" : "OUT (Outpatient)";
container.innerHTML = '<div class="pat-profile-card">' +
                      '<h3>' + p.name +'</h3>' +
                      '<p>Patient ID:'+p.patientNumber + '</p>'+
                      '<p>Age:'+ p.age+'</p>'+
                      '<p>Status:'+ status +'</p>'+
                      '</div>';
})();