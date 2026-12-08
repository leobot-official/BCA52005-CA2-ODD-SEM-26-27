/**
 * doctor/char-count.js (Roll No. 31)
 * Live 100-character countdown indicator.
 */
function bindCharCounter(textareaId, consultationId, maxlen) {
  const textarea = document.getElementById(textareaId);
  const counter = document.getElementById(consultationid);
  if(!textarea||!counter)return;

const limit = maxlen || 100;
function update(){
const remaining = limit - textarea.value.length;
counter.textContent = remaining + "characters remaining";
}
textarea.addEventListener("input",update);
update();
}
