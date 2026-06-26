// for selecting element from the dom
const signUpScreen = document.getElementById("signUpScreen")
const detailsInput = document.getElementById("detailsInput")
const signInScreen = document.getElementById("signInScreen")
const loginButton = document.getElementById("loginButton")
const signUpButton = document.getElementById("signUpButton")




const loginButton2 = document.getElementById("loginButton2")


// for login or sign up switch

loginButton.addEventListener("click",login);
signUpButton.addEventListener("click",signIn);

function login(){
    signUpScreen.classList.remove("screen-active")
    signUpScreen.classList.add("screen")
    signInScreen.classList.add("screen-active")
    signInScreen.classList.remove("screen")
}
function signIn() {
    signUpScreen.classList.remove("screen")
    signUpScreen.classList.add("screen-active")
    signInScreen.classList.add("screen")
    signInScreen.classList.remove("screen-active")
}


// for new user
let storedUsers = []

signUpBtn.addEventListener("click",()=>{
const firstName = document.getElementById("firstName")
const secondName = document.getElementById("secondName")
const email = document.getElementById("email")
const passWord = document.getElementById("passWord")
const confirmedPassWord = document.getElementById("confirmedPassWord")
const signUpBtn = document.getElementById("signUpBtn")

if (!firstName.value || !secondName.value || !email.value || !passWord.value || !confirmedPassWord.value) {
    alert("Fill in all field!")
    return;
}
if (passWord.value !== confirmedPassWord.value) {
    alert("Password not matched, kindly re-check!")
    return;
}


const newUser = { firstName: firstName.value, lastName: secondName.value, email: email.value, password: passWord.value, confirmPassword: confirmedPassWord.value }
let existingUser = storedUsers.find(user => user.email === email.value);

    if(existingUser){
        alert('This user already exist! kindly use a different email.');
        return;
    }

storedUsers.push(newUser)
localStorage.setItem("storedUsers", JSON.stringify(storedUsers))
window.location.href = 'https://mcfad01.github.io/Fadare-Michael-Portfolio/'
})


// for existing user login
loginButton2.addEventListener("click",()=>{
    const loginEmail = document.getElementById("emailInput").value;
    const loginPassword = document.getElementById("passwordInput").value;

    let existingUser = JSON.parse(localStorage.getItem("storedUsers"));

    let userInfo = existingUser.find(user => user.email === loginEmail && user.password === loginPassword);

    if(userInfo){
        window.location.href = 'https://mcfad01.github.io/Fadare-Michael-Portfolio/'
    }
    else{
        alert(`Invalid email/password`)
    }
})







