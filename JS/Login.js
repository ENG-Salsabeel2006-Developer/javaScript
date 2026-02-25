let email = document.querySelector("#email")
let password = document.querySelector("#pwd")
let loginBtn = document.querySelector("#sign_in")
let getEmail = localStorage.getItem("email")
let getPassword = localStorage.getItem("password")
loginBtn.addEventListener("click" , (item) => {
    item.preventDefault()
    if (email.value === "" || password.value === "") {
        alert("please fill data")
    } else {
        if (getEmail.trim() === email.value.trim() && getPassword.trim() === password.value.trim()) {
            setTimeout( () => {
                window.location = "main.html"
            } , 1500)
        } else {
            alert("email or password wrong")
        }
    }
})