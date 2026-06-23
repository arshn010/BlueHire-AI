function toggleChat(){

    let box = document.getElementById("chat-box");

    if(box.style.display === "flex"){
        box.style.display = "none";
    }else{
        box.style.display = "flex";
    }

}

function quickAction(type){

    if(type === "jobs"){
        window.location = "/jobs";
    }

    if(type === "tools"){
        window.location = "/tools";
    }

    if(type === "workers"){
        window.location = "/employer/dashboard";
    }

}

function addMessage(sender, text){

    const chat = document.getElementById("chat-messages");

    const msg = document.createElement("div");

    if(sender === "You"){
        msg.className = "user-msg";
        msg.innerText = "You: " + text;
    }else{
        msg.className = "bot-msg";
        msg.innerText = text;
    }

    chat.appendChild(msg);

    chat.scrollTop = chat.scrollHeight;

}

function sendChat(){

    const input = document.getElementById("chat-input");

    if(!input) return;

    const message = input.value.trim();

    if(!message) return;

    addMessage("You", message);

    input.value = "";

    fetch("/chat",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify({message: message})
    })
    .then(res => res.json())
    .then(data => {
        addMessage("AI", data.reply);
    })
    .catch(err => {
        console.error(err);
        addMessage("AI", "Something went wrong.");
    });

}

document.addEventListener("DOMContentLoaded", function () {

    const input = document.getElementById("chat-input");

    input.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            event.preventDefault(); // stop page reload
            sendChat();
        }
    });

});