let fName = document.querySelector("#uname")
let lName = document.querySelector("#uname2")
let email = document.querySelector("#email")
let password = document.querySelector("#pwd")
let registerBtn = document.querySelector("#sign_up")

registerBtn.addEventListener("click" , (item) => {
    item.preventDefault()
    if (fName.value === "" || lName.value === "" || email.value === "" || password.value === ""){
        alert("please fill data")
    } else {
        localStorage.setItem("fName" , fName.value)
        localStorage.setItem("lName" , lName.value)
        localStorage.setItem("email" , email.value)
        localStorage.setItem("password" , password.value)
        setTimeout( () => {
            window.location = "Login.html"
        },1500)
    } 
})