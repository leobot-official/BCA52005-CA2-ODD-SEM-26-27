function getAlertContainer(containerId='alertBox') {
    const targetId = containerId || 
'alertBox';
    return 
document.getElementById(targetId) ||
document.getElementById('alertBox');
}
function renderAlert(message, type, containerId='alertBox') {
    const container = 
getAlertContainer(containerId);

    if(!container) return;

container.classList.remove(
     'pt-alert-error',
     'pt-alert-success'
);
container.classList.add(type);
container.textContent = message;
container.style.display='block';
container.setAttribute('role','alert');
}
 
function showError(message, containerId='alertBox) {
  renderAlert(message,'pt-alert-error',containerId);
}
function showSuccess(message, containerId='alertBox') {
renderAlert(message,'pt-alert-success',containerId);
}
function  clearAlert(containerId = 'alertBox') {
const container = getAlertContainer(containerId);

   if (!container)return;
   container.textContent=";
   container.classList.remove(
     'pt-alert-error',
     'pt-alert-success'
);
container.style.display='none';
container.removeAttriubute('role');
)
}