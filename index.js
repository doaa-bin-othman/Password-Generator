let letters = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","!","@","#","$","%","^","&","*","<",">"]
let password = ""
let passwordOne = document.getElementById("first-password")
let passwordTwo = document.getElementById("second-password")

function generatePassword() {
    for(let i = 1; i < 13 ; i++)
        password += letters[Math.floor(Math.random() * 36)]
}

function getPassword() {
    generatePassword()
    passwordOne.textContent = password
    password = ""
    generatePassword()
    passwordTwo.textContent = password
    password = ""
}