/**
 * doctor/save-rx.js (Roll No. 30)
 * Save prescription items and show "Prescriptions stored successfully".
 */
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("prescriptionForm");
  if(!form){
     console.error("perscriptionForm not found");
     return;}
  
 form.addEventListener("submit",function(event){
     event.preventDefault();
     try{ 
         var prescriptionNumber = form.Selector('[name="perscriptionNumber"]')?.value || document.getElementById("prescriptionNumber")?.value;

         var consultationId=documentation.getElementById("consultationId")?.value;
         var patientNumber = documentation.getElementById("patientNumber")?.value;
         var doctorId = documentation.getElementById("doctorId")?.value;
         if(!perscriptionNumber || !consultationId || !patientNumber || !doctorId){
                       alert("prescription details are missing !");
                       return;}
         var items =[];
         var selects =form.querySelectorAll("select");
         selects.forEach(function(select){
               var row = select.parentElement;
               while(row && row !== form){
                   var quantityInput = row.querySelection('input[type="number"]');
                   var instructionInput = row.querySelector('input[type="text"],textarea');
                   if (quantityInput &&  instructionInput){
                       break;
                     }
                   row = row.parentElement;
               }
              if (!row || row == form) return;
              var medicineId = select.value;
              var quantity = Number(quantityInput.value);
              var instructions= instructionInput.value.trim();           
              if(!medicineId) return;
              if (!Number.isInteger(quantity)|| quantity < 1){
                     throw new Error("quantity must be a postitive integer (minimun 1)");}
             if (!instructions){
                     thrown new Error("empty Dosaage instruction ");}
             item.push({
                   medicineId : medicianId,
                   quantity: quantity,
                   instructions: instructions});
});
if (item.length === 0){
alert("please add at least one");
reutrn;}

var perscriptions=getData("perscriptions" || [];
var existing =prescriptions.find(function(p){
return.p.prescriptionNumber === prescriptionNumber;});
if (existing){
if (!Array.isArray(existing.items)){
existing.items =[];
}
existing.items.push(...items);
}else{
perscription.push({
perscriptionNumber:perscriptionNumber,
consultationId : consultationId,
patientNumber : patientNumber,
doctorId : doctorId,
items : items});
}               

});
