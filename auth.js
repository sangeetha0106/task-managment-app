function signupUser(){

  const name =
  document.getElementById("signupName").value;

  const email =
  document.getElementById("signupEmail").value;

  const password =
  document.getElementById("signupPassword").value;

  if(name === "" || email === "" || password === ""){

    alert("Please fill all fields");

    return;
  }

  const user = {

    name:name,
    email:email,
    password:password

  };

  localStorage.setItem("user",JSON.stringify(user));

  alert("Signup Successful");

  window.location.href = "login.html";
}

function loginUser(){

  const email =
  document.getElementById("loginEmail").value;

  const password =
  document.getElementById("loginPassword").value;

  const savedUser =
  JSON.parse(localStorage.getItem("user"));

  if(savedUser === null){

    alert("No account found");

    return;
  }

  if(
    email === savedUser.email &&
    password === savedUser.password
  ){

    alert("Login Successful");

    window.location.href = "index.html";

  }else{

    alert("Invalid Email or Password");
  }
}