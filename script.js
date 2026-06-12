function addMessage() {

    let name = document.getElementById("name").value;
    let message = document.getElementById("message").value;

    if(name === "" || message === ""){
        alert("Please fill all fields");
        return;
    }

    let guestbook = document.getElementById("guestbook");

    let entry = document.createElement("div");
    entry.classList.add("entry");

    entry.innerHTML = `
        <h3>${name}</h3>
        <p>${message}</p>
    `;

    guestbook.appendChild(entry);

    document.getElementById("name").value = "";
    document.getElementById("message").value = "";
}