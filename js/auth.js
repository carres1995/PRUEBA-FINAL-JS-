const API = "http://localhost:3003/users";
const password = document.getElementById("password")
const usernameRegister = document.getElementById("username");
const usernameLogin = document.getElementById("name");
const loginBtn = document.getElementById("loginBtn");
const goRegister = document.getElementById("goRegister");
const registerBtn = document.getElementById("registerBtn");
const btnLogin = document.getElementById("btn-login")
const email = document.getElementById("email")



if (loginBtn) {
  loginBtn.addEventListener("click", login);
}


if (goRegister) {
  goRegister.addEventListener("click", () => {
    window.location.href = "./templates/register.html";
  });
}

if(btnLogin){
    btnLogin.addEventListener("click", ()=> {
        window.location.href = "./crud.html"
    })
}


if (registerBtn) {
  registerBtn.addEventListener("click", register);
}

function login() {
  const psw = password.value;
  const name = usernameLogin.value
  console.log(`${API}?name=${name}&psw=${psw}`)
  fetch(`${API}?name=${name}&psw=${psw}`)

    .then(res => res.json())
    .then(users => {
      console.log(users)
      if (users.length === 0) {
        alert("Credenciales incorrectas");
        return;
      }
      
      const user = users[0];
      localStorage.setItem("session", JSON.stringify(user));
      

      window.location.href =user.role === "admin" ? "./templates/admin.html" : "./templates/user.html";
    });
}

function register() {
    const name = usernameRegister.value;
    const newEmail = email.value;
    const psw = password.value;
    const date= {
      name: name,  
      newEmail:newEmail,
      psw:psw,
      role: "user"
    }
    fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(date)
  }).then(res => {
    console.log("guardado con exito")
    window.location.href = "../index.html"
  })
}