function validation_login(){
    var email=document.getElementById("email").value;
    var password=document.getElementById("password").value;

    if (email === " " && password === " ")
        {
        alert("email and password are empty :");
    }elseif(email === " ")
    {
        alert("email is empty :");
    }elseif(password === " ")
    {
        alert("password is empty :");
    }
}


function Validation_infos() {
  const first_Name = document.getElementById("first_Name").value.trim();
  const last_Name  = document.getElementById("last_Name").value.trim();
  const email     = document.getElementById("email").value.trim();
  const address   = document.getElementById("address").value.trim();
  const age       = parseInt(document.getElementById("age").value, 10);
  const phone_number     = document.getElementById("phone_number").value.trim();
  const password  = document.getElementById("password").value.trim();
  const confirm   = document.getElementById("confirmPassword").value.trim();
  const wilaya    = document.getElementById("wilaya").value;
  const gender    = document.getElementById("gender").value;

  let errors   = [];
  let messages = [];


  if (first_Name === "") errors.push("where is your name");
  if (last_Name  === "") errors.push("where is your name");
  if (email     === "") errors.push("where is your emqil");
  if (address   === "") errors.push("where is your address");


  if (  age < 17  || age > 100)
    errors.push("the age must be between 17 and 100 ");

  
  const phoneDigits = phone.replace(/\s+/g, "");
  if (!/^\d{9}$/.test(phoneDigits) && !/^\d{10}$/.test(phoneDigits))
    errors.push("the phone number must contain 9 numbers (olbligatori) or 10 number (with 0) ");

 
  if (password === "" || confirm === "")
    errors.push("you must confirm your password");
  else if (password.length < 8)
    errors.push("password must contain at least 8 characters ");
  else if (password !== confirm)
    errors.push("wrong password ");

 
  if (wilaya) messages.push("Wilaya select : " + wilaya);
  else        errors.push("must select a wilaya ");

  if (gender) messages.push("gender select  : " + gender);
  else        errors.push("why are you gay , select one ");

  
  if (errors.length > 0) {
    alert("Erreurs :\n" + errors.join("\n"));
    return false;
  }

 
  alert("Information Confirmed :\n" + messages.join("\n"));
  return true;
}


function Validation_order() {
  const color    = document.getElementById("color").value;
  const quantity = document.getElementById("quantity").value;
  let errors   = [];
  let messages = [];

  if (color)    messages.push("Couleur select : " + color);
  else          errors.push("choose a color ");

  if (quantity) messages.push("Quantité select : " + quantity);
  else          errors.push("how many do you want ");

  if (errors.length > 0) {
    alert("Erreur :\n" + errors.join("\n"));
    return false;
  }

  alert("Commande confirmed :\n" + messages.join("\n"));
  return true;
}