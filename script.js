function login(){
  let firstName =
  document.getElementById("firstName").value;
  let lastName =
  document.getElementById("lastName").value;
  let email =
  document.getElementById("email").value;
  let password =
  document.getElementById("password").value;
  let confirmPassword =
  document.getElementById("confirmPassword").value;

  if(
    firstName === "" ||
    lastName === "" ||
    email === "" ||
    password === "" ||
    confirmPassword === ""
  ){

    document.getElementById("errorText")
    .innerHTML =
    "Please fill all details";

  }else if(password !== confirmPassword){

    document.getElementById("errorText")
    .innerHTML =
    "Passwords not matching";

  }else{

    document.getElementById("loginPage")
    .style.display = "none";
  }
}

function showSection(id){
  let sections =
  document.querySelectorAll(".section");
  sections.forEach(section => {
    section.style.display = "none";
  });

  document.getElementById(id)
  .style.display = "block";
}

function showDetails(name,role,status){
  document.getElementById("modal")
  .style.display = "flex";
  document.getElementById("userName")
  .innerHTML =
  "<strong>Name :</strong> " + name;
  document.getElementById("userRole")
  .innerHTML =
  "<strong>Role :</strong> " + role;
  document.getElementById("userStatus")
  .innerHTML =
  "<strong>Status :</strong> " + status;
}

function closeModal(){
  document.getElementById("modal")
  .style.display = "none";
}

function showPopup(id){
  document.getElementById(id)
  .style.display = "flex";
}

function closePopup(id){
  document.getElementById(id)
  .style.display = "none";
}

function searchUsers(){
  let input =
  document.getElementById("searchInput")
  .value.toLowerCase();
  let table =
  document.getElementById("userTable");
  let tr =
  table.getElementsByTagName("tr");
  for(let i=1;i<tr.length;i++){
    let td =
    tr[i].getElementsByTagName("td")[1];
    if(td){
      let txtValue =
      td.textContent || td.innerText;
      if(
        txtValue.toLowerCase()
        .indexOf(input) > -1
      ){
        tr[i].style.display = "";

      }else{
        tr[i].style.display = "none";
      }
    }
  }
}

function toggleDarkMode(){
  document.body.classList.toggle("dark-mode");
}

function logout(){
  location.reload();
}