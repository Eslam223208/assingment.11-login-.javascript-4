var signupName = document.getElementById('signupName')
var signupEmail = document.getElementById('signupEmail')
var signupPassword = document.getElementById('signupPassword')
var signinEmail = document.getElementById('signinEmail')
var signinPassword = document.getElementById('signinPassword')

var pathparts = location.pathname.split('/');
var baseURL = ''
for (var i = 0; i < pathparts.length - 1; i++) {
    baseURL += '/' + pathparts[i]
}
console.log(baseURL);

var username = localStorage.getItem('sessionUsername')
if (username) {
    document.getElementById('username').innerHTML = "Welcome " + username
}

var signUpArray = []
if (localStorage.getItem('users') == null) {
    signUpArray = []
} else {
    signUpArray = JSON.parse(localStorage.getItem('users'))
}

function isValidSignup() {
  const name = signupName.value.trim();
  const email = signupEmail.value.trim();
  const password = signupPassword.value.trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

  if (name === "" || email === "" || password === "") {
    signupValidMessage("All fields are required", "danger");
    return false;
  }

  if (!emailRegex.test(email)) {
    signupValidMessage("Please enter a valid email address", "danger");
    return false;
  }

  if (!passwordRegex.test(password)) {
    signupValidMessage("Password must be at least 6 characters and include letters and numbers", "danger");
    return false;
  }

  return true;
}

function signupValidMessage(message, type) {
  document.getElementById('exist').innerHTML = `<span class="text-${type} m-3">${message}</span>`;
}

function isEmailExist() {
    for (var i = 0; i < signUpArray.length; i++) {
        if (signUpArray[i].email.toLowerCase() == signupEmail.value.toLowerCase()) {
            return false;
        }
    }
    return true;
}

function signUp() {
  if (!isValidSignup()) return;

  const signUp = {
    name: signupName.value.trim(),
    email: signupEmail.value.trim(),
    password: signupPassword.value.trim(),
  };

  if (!isEmailExist()) {
    signupValidMessage("Email already exists", "danger");
    return;
  }

  signUpArray.push(signUp);
  localStorage.setItem('users', JSON.stringify(signUpArray));
  signupValidMessage("Success! Account created", "success");
}

function isLoginEmpty() {

    if (signinPassword.value == "" || signinEmail.value == "") {
        return false
    } else {
        return true
    }
}
function login() {
    if (isLoginEmpty() == false) {
        document.getElementById('incorrect').innerHTML = '<span class="text-danger m-3">All inputs are required</span>';
        return false;
    }

    var email = signinEmail.value.toLowerCase();
    var password = signinPassword.value.toLowerCase();
    var found = false;

    for (var i = 0; i < signUpArray.length; i++) {
        if (
            signUpArray[i].email.toLowerCase() === email &&
            signUpArray[i].password.toLowerCase() === password
        ) {
            localStorage.setItem('sessionUsername', signUpArray[i].name);
            found = true;
            break;
        }
    }

    if (found) {
        location.replace('home.html');
    } else {
        document.getElementById('incorrect').innerHTML = '<span class="p-2 text-danger">Incorrect email or password</span>';
    }
}

if (username == null && location.pathname.includes('home.html')) {
    location.replace('index.html');
}

function logout() {
    localStorage.removeItem('sessionUsername')
}

