const traces = [
    {
        id: "TR-1001",
        endpoint: "/api/products",
        service: "Product Service",
        duration: 182,
        status: "Slow"
    },
    {
        id: "TR-1002",
        endpoint: "/api/login",
        service: "Auth Service",
        duration: 46,
        status: "Healthy"
    },
    {
        id: "TR-1003",
        endpoint: "/api/orders",
        service: "Order Service",
        duration: 88,
        status: "Healthy"
    },
    {
        id: "TR-1004",
        endpoint: "/api/users",
        service: "User Service",
        duration: 132,
        status: "Healthy"
    }
];

function loadTable() {

    const tbody = document.getElementById("traceTable");

    tbody.innerHTML = "";

    traces.forEach(trace => {

        tbody.innerHTML += `
        <tr>
            <td>${trace.id}</td>
            <td>${trace.endpoint}</td>
            <td>${trace.service}</td>
            <td>${trace.duration} ms</td>
            <td>${trace.status}</td>
        </tr>
        `;

    });

}

document.getElementById("refreshBtn").onclick = () => {

    traces.forEach(trace => {

        trace.duration = Math.floor(Math.random() * 180) + 30;

        trace.status = trace.duration > 150 ? "Slow" : "Healthy";

    });

    loadTable();

};

loadTable();