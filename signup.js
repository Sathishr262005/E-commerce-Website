let form = document.querySelector("form");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    let username = document.getElementById("username").value
    let email = document.getElementById("email").value
    let password = document.getElementById("password").value

    console.log(username,email,password);

    localStorage.setItem("signupEmail",email);
    localStorage.setItem("signupPass",password);
    
    alert("signup successfull")
    open("./login.html");
})