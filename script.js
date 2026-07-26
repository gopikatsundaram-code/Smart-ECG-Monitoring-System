// ==========================
// ECG Chart
// ==========================

const ctx = document.getElementById("ecgChart");

if (ctx) {

    const ecgChart = new Chart(ctx, {
        type: "line",
        data: {
            labels: [],
            datasets: [{
                data: [],
                borderColor: "red",
                borderWidth: 3,
                fill: false,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            animation: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    min: -2,
                    max: 4
                }
            }
        }
    });

    let t = 0;

    setInterval(() => {

        // Heart Rate
        const bpm = Math.floor(Math.random() * 41) + 60;

        const bpmValue = document.getElementById("bpmValue");
        if (bpmValue) {
            bpmValue.innerHTML = bpm + " BPM";
        }

        // Blood Pressure
        const sys = Math.floor(Math.random() * 21) + 110;
        const dia = Math.floor(Math.random() * 11) + 70;

        const bpValue = document.getElementById("bpValue");
        if (bpValue) {
            bpValue.innerHTML = sys + " / " + dia;
        }

        // Oxygen
        const oxygen = Math.floor(Math.random() * 3) + 97;

        const oxygenValue = document.getElementById("oxygenValue");
        if (oxygenValue) {
            oxygenValue.innerHTML = oxygen + "%";
        }

        // Temperature
        const temp = (36 + Math.random()).toFixed(1);

        const tempValue = document.getElementById("tempValue");
        if (tempValue) {
            tempValue.innerHTML = temp + "°C";
        }
        // Health Summary
document.getElementById("summaryBpm").innerHTML = bpm + " BPM";
document.getElementById("summaryBP").innerHTML = sys + " / " + dia;
document.getElementById("summaryOxygen").innerHTML = oxygen + "%";
document.getElementById("summaryTemp").innerHTML = temp + "°C";

        // Date & Time
        const now = new Date();

        const dateTime = document.getElementById("dateTime");
        if (dateTime) {
            dateTime.innerHTML = now.toLocaleString();
        }
        // Live Sync Time
const syncTime = document.getElementById("syncTime");

if (syncTime) {
    syncTime.innerHTML = now.toLocaleTimeString();
}

        const lastUpdated = document.getElementById("lastUpdated");
        if (lastUpdated) {
            lastUpdated.innerHTML = now.toLocaleTimeString();
        }

        // Sensor Status
        const sensorStatus = document.getElementById("sensorStatus");

        if (sensorStatus) {

            if (Math.random() > 0.95) {
                sensorStatus.innerHTML = "🔴 Disconnected";
                sensorStatus.style.color = "red";
            } else {
                sensorStatus.innerHTML = "🟢 Connected";
                sensorStatus.style.color = "green";
            }

        }

        // Emergency Alert
        const alertBox = document.getElementById("alertBox");
        const alertMessage = document.getElementById("alertMessage");
        const status = document.getElementById("status");

        if (status && alertBox && alertMessage) {

            if (bpm > 100) {

                status.innerHTML = "🔴 High Heart Rate";

                alertBox.style.display = "block";

                alertMessage.innerHTML =
                    "⚠️ High Heart Rate Detected!";

            } else if (bpm < 60) {

                status.innerHTML = "🔴 Low Heart Rate";

                alertBox.style.display = "block";

                alertMessage.innerHTML =
                    "⚠️ Low Heart Rate Detected!";

            } else {

                status.innerHTML = "🟢 Normal";

                alertBox.style.display = "none";
            }

        }

        // ECG Signal
        let ecg = Math.sin(t * 0.3) + (Math.random() * 0.3);

        if (t % 10 === 0) {
            ecg += 2;
        }

        ecgChart.data.labels.push(t);
        ecgChart.data.datasets[0].data.push(ecg);

        if (ecgChart.data.labels.length > 60) {

            ecgChart.data.labels.shift();
            ecgChart.data.datasets[0].data.shift();

        }

        ecgChart.update();

        t++;

    }, 100);

}

// ==========================
// Dark Mode
// ==========================

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

// ==========================
// Download PDF Report
// ==========================

async function downloadReport() {

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("Smart ECG Monitoring System", 20, 20);

    doc.setFontSize(15);
    doc.text("Patient Health Report", 20, 35);

    doc.line(20, 40, 190, 40);

    doc.text("Patient Name : Gopika", 20, 55);
    doc.text("Patient ID : ECG001", 20, 65);
    doc.text("Age : 21", 20, 75);
    doc.text("Gender : Female", 20, 85);

    doc.text("Heart Rate : 72 BPM", 20, 105);
    doc.text("Blood Pressure : 120 / 80 mmHg", 20, 115);
    doc.text("Oxygen Level : 98%", 20, 125);
    doc.text("Temperature : 36.8°C", 20, 135);

    doc.text("Status : Healthy", 20, 150);

    doc.text("Generated : " + new Date().toLocaleString(), 20, 170);

    doc.save("Patient_Report.pdf");
}