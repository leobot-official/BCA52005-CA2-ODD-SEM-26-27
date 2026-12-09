/**
 * patient/symptom-tags.js (Roll No. 46)
 * Clickable quick symptom buttons appending to #feedback.
 */
var selectedSymptomTags = [];
function initSymptomChips() {
  // TODO: Attach click handlers to .symptom-chip-btn
var selectedSymptomTag=[];
function initSymptomchips(){
const symptombutton=document.querySelectorAll(.sysmptom-chip-btn");
const feedback=document.getElemtById("feedback");
symptomButtons.forEach(function(button){\button.addEventListener("click",function(){
const symptom=button.textContent.trim();
if(!selectedSymptomTags.includes(symptom)){
selectedSymptomTags.push(symptom);
const currentText=Feedback.value.trim();
const newText=currentText
?currentText+","+symptom
:symptom;
if(newText.lenght<=100){
feedback.value=newText;
}
else{
selectedSymptomTags.pop();
alert("Maximum 100 characters allowed.");
}
}
});
});
}
document.addEventListener("DOMContentLoaded",fuction(){
initSymptomChips();
});


}
