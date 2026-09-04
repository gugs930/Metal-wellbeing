const input = document.getElementById("user-input");

input.addEventListener("keypress", function(event){

    if(event.key==="Enter"){

        sendMessage();

    }

});

async function sendMessage(){

    const text = input.value.trim();

    if(text==="") return;

    const chat = document.getElementById("chat-box");

    chat.innerHTML += `
        <div class="message user">
            ${text}
        </div>
    `;

    input.value="";

    chat.innerHTML += `
        <div class="message bot" id="loading">
            Thinking...
        </div>
    `;

    chat.scrollTop = chat.scrollHeight;

    const response = await fetch("/chat",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            message:text

        })

    });

    const data = await response.json();

    document.getElementById("loading").remove();

    chat.innerHTML += `
        <div class="message bot">
            ${data.reply}
        </div>
    `;

    chat.scrollTop = chat.scrollHeight;

}