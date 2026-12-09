/**
 * patient/seed-data.js (Roll No. 52)
 * Wire #btnLoadSampleData to seedSampleData(true).
 */
function loadDemoAndReload() {
  seedSampleData(true);
  window.location.reload();
}
document.addEventListener('DOMContentLoaded',function(){
const btn = document.getElementByld('btnLoadSampleData');
if(btn){
btn.addEventListener('click',loadDemoAndReload);
}
});