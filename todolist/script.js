function addTask() {
    let input = document.getElementById("inputBox");
    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span class="text">${taskText}</span>
        <span class="edit" onclick="editTask(this)">Edit</span>
        <span class="delete" onclick="removeTask(this)">X</span>
    `;

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

function removeTask(element) {
    element.parentElement.remove();
}

function editTask(element) {
    let li = element.parentElement;
    let textSpan = li.querySelector(".text");

    let newText = prompt("Edit your task:", textSpan.textContent);

    if (newText !== null && newText.trim() !== "") {
        textSpan.textContent = newText.trim();
    }
}
