/**
 * login/navbar.js (Roll No. 05)
 * Render top navigation bar with username, role, links, and Logout button.
 */
function renderNavbar(activePath) {
  var navRoot = document.getElementById("navbarRoot");
  // TODO: Build header HTML for Admin / Clerk / Doctor / Patient
  function showAlert(msg, isSuccess){
      const box=document.getElementById("alertbox")
      box.className=isSuccess ? "pt-Alert-sucess" : "pt-alert-error";
      box.textcontent=msg;
   }
//roles
    const menus={
        admin:'<a herf="#/admin>dashboard</a><a herf="#/users">user</a><a href="#/patients">patient</a>
        doctor:'<a href="#/doctor>dashboard</a><a href="#/patients">patient</a>
        patient:'<a href="#/nurse>dashboard</a>
        clerk: '<a href="#/clerk>dashboard</a><a href="#/patients">patients</a>
}

        function loadNavbar{
                const nav = document.getElement.Id(rootnavbar);
                const user=JSON.parse(sessionStorage.getItem("pt_logged_in_user"));

                if(!user){
                     showAlert("please log in first",false);
                     nav.innerHTML= '<a href="#/login>sign-In</a>;
                     return;
                 }

               nav.innerHTML=' <nav>
                               ${menu$[user.role]|| " "}
                               <span>${user.fullName}</span>
                               <span>(${user.role})</span>
                               <button id="btnlogout"> logout</button>
                               </nav>';

                 document.getElementId("btnlogout").onclick=function()
                 {
                 sessionStorage.removeItem("pt_logged_in_user");
                 showAlert("Logged out sucessfully.",true);
                 window.location.hash="#/login";
                 };
                 window.onload=loadNavbar;
}