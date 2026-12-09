/**
 * login/auth.js (Roll No. 02)
 * Check credentials in localStorage 'users' store and redirect by role.
 */
function handleLoginSubmit(event) {
  event.preventDefault();
  // Get login details 

const loginName = document.getElementById("loginName").value.trim();
const password = document.getElementById("password").value;
// Get users from shared storage 

const users = getData("users") || [];
// find matching user 

const matched = user.find(user => user.loginName === loginName && user.password === password);

// validate credentials 

if (!matched) {
   alert("Invalid Login ID or Password!");
   return;
}

// save user session 

setSessionUser(matched); 

// Get user role

const role = String(matched.role).toLowerCase();

// Redirect according to role 

const dashboardPages = {
     admin: "../admin/dashboard.html",
     doctor: "../doctor/
 dashboard.html",
     clerk: "../clerk/dashboard.html",
     patient: "../patient/
 dashboard.html"
};

if (dashboardPages[role]) {
    window.location.href = dashboardPages[role];
} else {
     alert("Invalid user role!");
}
}