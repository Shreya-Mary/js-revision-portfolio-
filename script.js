function getWeather() {
    const city = document.getElementById("city").value;
    const result = document.getElementById("weatherResult");

    if (city === "") {
        result.textContent = "Please enter a city name";
        return;
    }

   
    result.textContent = `Weather in ${city}: 28°C, Sunny`;
}


function addTask() {
    const input = document.getElementById("taskInput");
    const list = document.getElementById("taskList");

    if (input.value === "") return;

    const li = document.createElement("li");
    li.textContent = input.value;
    li.onclick = () => li.remove();

    list.appendChild(li);
    input.value = "";
}


document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("formStatus").textContent =
        "Message sent successfully (Email API integration pending)";
});