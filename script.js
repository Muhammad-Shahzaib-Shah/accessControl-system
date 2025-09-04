function checkAccess() {
  let role = document.getElementById("role").value;
  let experience = document.getElementById("experience").value;
  let department = document.getElementById("department").value;
  let result = document.getElementById("result");
  console.log(role);
  
  let access = false;

  if (role == "admin") {
    access = true;
  } else if (role == "manager" && experience >= 2) {
    access = true;
  } else if (role == "employee" && experience > 3 && (department === "it" || department === "hr")) {
    access = true;
  } else if (role == "intern") {
    access = false;
  }

  if (access) {
    result.style.color = "green";
    result.textContent = "Access Granted ";
  } else {
    result.style.color = "red";
    result.textContent = "Access Denied ";
  }
}
