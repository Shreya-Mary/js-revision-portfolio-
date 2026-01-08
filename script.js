// EmailJS Init
emailjs.init("YOUR_PUBLIC_KEY");

// Weather App
function getWeather() {
    const city = document.getElementById("city").value;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_API_KEY&units=metric`)
        .then(response => response.json())
        .then(data => {
            document.getElementById("weatherResult").innerText =
                "Temperature: " + data.main.temp + " °C";
        })
        .catch(() => {
            document.getElementById("weatherResult").innerText = "City not found";
        });
}

// To Do App
function addTask() {
    const task = document.getElementById("taskInput").value;
    if (task === "") return;

    const li = document.createElement("li");
    li.textContent = task;
    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskInput").value = "";
}

// Contact Form
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.send("service_id", "template_id", {
        name: name.value,
        email: email.value,
        message: message.value
    }).then(() => {
        alert("Message sent successfully");
        document.getElementById("contactForm").reset();
    });
});
