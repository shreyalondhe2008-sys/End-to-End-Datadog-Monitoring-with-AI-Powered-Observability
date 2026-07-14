const alerts = [
    {
        service: "CPU Usage",
        severity: "High",
        message: "CPU usage exceeded 90%"
    },
    {
        service: "Memory",
        severity: "Medium",
        message: "Memory usage increasing rapidly"
    },
    {
        service: "Login Activity",
        severity: "High",
        message: "Suspicious login detected"
    }
];

function loadAlerts() {
    const alertList = document.getElementById("alertList");

    alerts.forEach(alert => {
        const li = document.createElement("li");
        li.innerHTML =
            `<strong>${alert.service}</strong> - ${alert.severity}<br>${alert.message}`;
        alertList.appendChild(li);
    });
}

function saveSettings() {
    const enabled = document.getElementById("enableAI").checked;
    const sensitivity = document.getElementById("sensitivity").value;

    alert(
        `Settings Saved\n\nAI Monitoring: ${enabled}\nSensitivity: ${sensitivity}`
    );
}

window.onload = loadAlerts;