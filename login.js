let form = document.querySelector("form")

form.addEventListener("submit",(e)=>{

    e.preventDefault()

    let loginemail = document.getElementById("email").value
    let loginpass = document.getElementById("password").value

    console.log(loginemail,loginpass);

    let signupEmail = localStorage.getItem("signupEmail")
    let signupPass = localStorage.getItem("signupPass")

    if(loginemail == signupEmail && loginpass == signupPass )
    {
        alert("login successfully")
        open("./home.html")
    }
    else
    {
        alert("Something Wrong about the credentials")
    }

})