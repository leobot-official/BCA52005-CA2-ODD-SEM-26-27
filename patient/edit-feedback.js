(function (){
var container =
document.getElementById('patientProfileCard');
if(!container) return;
function load() {
var data = [];
try {
data = getData('patients');
if (typeof data === 'string') data = JSON.parse(data);
}catch (e) {
data = [];
}
return Array.isArray(data) ? data : [];
}
function esc(v) {
var d = document.createElement('div');
d.textContent = v == null ? ' ' : v;
return d.innerHTML;
}
function render() {
var patients = load();
if(patients.length ==0) {
container.innerHTML ='<div class = "pat-profile-card"><p>No patient registered.</p></div>';
return;
}
container.innerHTML = patients.map(function (p) {
var isIn = String(p.type).toUpperCase() == 'IN;
return (
'<div class="pat-profile-card">'+
'<h3>' + esc(p.name) + '</h3>'+
'<p><strong>Patient ID;</strong>'+
esc(p.patientNumber) + '</p> +
'<p><strong>Name;</strong>' + esc(p.name)+'</p>'+
'<p><strong>Age;</strong>' + esc(p.age)+ '</p>'+
'<span class="pat-status ' +(isIn ? 'in':'out')+ ">'+
(isIn ?'IN': 'OUT') + '</span></p>' +
'<\div>');
}).join(");
}
render();
window.renderPatientProfileCard =render;