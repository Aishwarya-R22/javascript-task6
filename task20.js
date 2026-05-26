let password = "navi@123";

if(password.includes("@") && password.length >= 8){
  console.log("Strong Password");
}
else{
  console.log("Weak Password");
}