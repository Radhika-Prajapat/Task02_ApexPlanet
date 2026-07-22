function addTask()
{
    let task =
    document.getElementById("task").value;

    if(task=="")
    {
        alert("Enter a task");
        return;
    }

    let li =
    document.createElement("li");

    li.innerHTML =
    task +
    " <button onclick='this.parentElement.remove()'>Delete</button>";

    document.getElementById("list")
    .appendChild(li);

    document.getElementById("task").value="";
}



function validateForm()
{
    let name =
    document.getElementById("name").value;

    let email =
    document.getElementById("email").value;

    if(name=="" || email=="")
    {
        alert("Please fill all fields");
        return false;
    }

    alert("Form Submitted Successfully");

    return true;
}