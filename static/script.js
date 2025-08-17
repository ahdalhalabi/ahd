// function sendMessage() {
//     const input = document.getElementById("search");
//     const message = input.value.trim();
//     if (!message) return;

//     const msgContainer = document.getElementById("messages");
//     msgContainer.innerHTML += `<div><strong>You:</strong> ${message}</div>`;

//     fetch("/chat", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ message })
//     })
//     .then(res => res.json())
//     .then(data => {
//         msgContainer.innerHTML += `<div><strong>Cyber AI:</strong> ${data.reply}</div>`;
//         msgContainer.scrollTop = msgContainer.scrollHeight;
//         input.value = "";
//     })
//     .catch(err => {
//         msgContainer.innerHTML += `<div style="color:red;">⚠️ Connection error.</div>`;
//     });
// }

let email =document.getElementById("email");
let password = document.getElementById("password");
let login =document.getElementById("login");
let rigester = document.getElementById("rigester")


function validtionemail()
{
    let regex = /^[a-z0-9]+@+gmail+.+com$/
    if(regex.test(email.value))
    {
        // document.getElementById("emailtest").classList.remove("d-none")
        email.style.color = "green"
        return true;
    }
    else
    {
        // document.getElementById("emailtest").classList.add("d-none")
        email.style.color = "red"
        return false ;
    }
}



function validtionpasword()
{
let regex = /^[A-Z][a-z 0-9]{8,}$/
   if(regex.test(password.value))
    {
        // document.getElementById("ahd").classList.add("d-none")
        password.style.color = "green"
        return true;
    }
    else
    {
        // document.getElementById("ahd").classList.remove("d-none")
        password.style.color = "red"
        return false ;
    }
}

let savearray = [];
if(localStorage.ahd != null)
{
    savearray=JSON.parse(localStorage.ahd)
}
else
{
    savearray = [];

}




login.addEventListener("click" , function (){
    let ema = validtionemail();
    let pass = validtionpasword();

    if (ema && pass )
    {
       let savedata =
{
        email:email.value, 
        password:password.value ,
}

        savearray.push(savedata)
        localStorage.setItem("ahd" , JSON.stringify(savearray))
        alert("Login is done welcome to Ai Cyber ")
window.location.href = "/page2"
        cleandata()
    }
    else
    {
        alert("Please Login Corect")
    }
    
    
    


})


rigester.addEventListener("click" , function(){
    let ema = validtionemail();
    let pass = validtionpasword();
    if(ema && pass)
    {
        return true
    }
    else
    {
        alert("You will to create a new account")
        window.location.href = "http://gmail.com"
    }
})


function cleandata()
{
    email.value = ''
    password.value = '' 
}



document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("libraryBtn");
    if (btn) {
        btn.addEventListener("click", function () {
            window.location.href = "/Libary.html"; // يفتح صفحة المكتبة
        });
    }
});


//////


// function addMessage(text, sender) {
//     const messagesDiv = document.getElementById("messages");
//     const messageEl = document.createElement("div");
//     messageEl.classList.add("message", sender); // يضيف class message و user/assistant
//     messageEl.textContent = text;
//     messagesDiv.appendChild(messageEl);
//     messagesDiv.scrollTop = messagesDiv.scrollHeight;
// }

// function sendMessage() {
//     const input = document.getElementById("search");
//     const text = input.value.trim();
//     if (text === "") return;

//     addMessage(text, "user"); // رسالة المستخدم
//     input.value = "";

//     fetch("/chat", {
//         method: "POST",
//         body: JSON.stringify({ message: text }),
//         headers: { "Content-Type": "application/json" },
//     })
//     .then(res => res.json())
//     .then(data => {
//         addMessage(data.reply, "assistant"); // رد البوت
//     });
// }



////////////////////


function addMessage(text, sender) {
    const messagesDiv = document.getElementById("messages");
    const messageEl = document.createElement("div");
    messageEl.classList.add("message", sender);
    messageEl.textContent = text;
    messagesDiv.appendChild(messageEl);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById("search");
    const text = input.value.trim();
    if (text === "") return;

    addMessage(text, "user");
    input.value = "";

    fetch("/chat", {
        method: "POST",
        body: JSON.stringify({ message: text }),
        headers: { "Content-Type": "application/json" },
    })
    .then(res => res.json())
    .then(data => addMessage(data.reply, "assistant"))
    .catch(err => addMessage("⚠️ Connection error.", "assistant"));
}

