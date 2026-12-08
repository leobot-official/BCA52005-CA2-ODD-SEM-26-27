const SESSION_KEY ="pt_logged_in_user";
function showAlert(message,type = "success"){
const alertBox = document.getElementById("alertBox");
if(!alertBox) return;
alertBox.textContent = message;
alertBox.className = " alert " + type;
alertBox.style.display = "block";
}
function setSessionUser(user){
if(!user) {
showAlert("Invaild user details!","error");
return false;
}
const sessionUser ={
loginName : user.loginName,
fullName : user,fullName,
role: user.role
};
sessionStorage.setItem(
SESSION_KEY,
JSON.stringify(sessionUser));
showAlert("Login sucessful!", "sucess");
renderNavbar();
return true;
}
function getSessionUser(){
const user =
sessionStorage.getItem(SESSION_KEY);
if (!user){
return null;
}
try{
return JSON.parse(user);
} catch (error){
sessionStorage.removeItem(SESSION_KEY);
return null;
}
}
function requiredAuth(roles =[]){
const user = getSessionUser();
if(!User){
showAlert("Please login first!", "error");
window.location.href ="login,html";
return false;
}
if (roles.length>0 && ! roles.include(user.role)){
showAlert("Acess denied!", "error");
return false;
}
return true;
}
function renderNavbar(){
const User = getSessionUser();
const navbarRoot = document.getElementById("navbarRoot");
if(!navbarRoot || !user) return;
navbarRoot.innerHTML =<span>Welcome, ${user.fullName}</span>
<<span>Role: ${user.role}</span>
<button id="btnLogout">Logout</button>;
document.getElementById("btnLogout").addEventListener("click"),logout);}
function logout(){
sessionStorage.removeItem(SESSION_KEY);
showAlert("Logged out successfully!","success");
window.location.href = "login.html";
document.addEventListener("DOMContent Loaded",function(){
if(getSessionUUser()){
renderNavbar();
}
});
