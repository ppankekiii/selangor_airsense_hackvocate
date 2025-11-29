mapboxgl.accessToken = "pk.eyJ1IjoicHBhbmtla2tpaSIsImEiOiJjbWlqcW03MnowOTQ4M2ZzNXZsM3N4ZWd2In0.bjH2vT2lrXpgLz7bUrNK9Q";

/* -------- Date & Time -------- */
function updateDateTime() {
    const now = new Date();
    const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    const formattedDate = now.toLocaleDateString("en-MY", options);
    const formattedTime = now.toLocaleTimeString("en-MY");
    document.getElementById("datetime").innerHTML = `${formattedDate} | ${formattedTime}`;
}
setInterval(updateDateTime, 1000);
updateDateTime();

/* -------- Symptom Checker -------- */
document.getElementById("checkHealthBtn").addEventListener("click", () => {
    const symptoms = document.querySelectorAll(".symptom:checked");
    const alertBox = document.getElementById("alertBox");
    if (symptoms.length >= 1) {
        alertBox.style.display = "block";
        alertBox.scrollIntoView({ behavior: "smooth" });
    } else {
        alertBox.style.display = "none";
        alert("Please select at least one symptom.");
    }
});

/* -------- Fake District Data -------- */
let districts = [
    { name: "Petaling", pm25: 130 },
    { name: "Shah Alam", pm25: 90 },
    { name: "Klang", pm25: 160 },
    { name: "Gombak", pm25: 50 },
    { name: "Hulu Langat", pm25: 70 },
    { name: "Kuala Selangor", pm25: 40 },
    { name: "Sabak Bernam", pm25: 20 },
    { name: "Hulu Selangor", pm25: 80 },
    { name: "Sepang", pm25: 110 }
];

// Sort by PM2.5 descending
districts.sort((a,b)=>b.pm25-a.pm25);

const districtList = document.getElementById("districtList");
const searchBox = document.getElementById("searchBox");

// Function to get color based on PM2.5
function getColor(pm) {
    if(pm <= 50) return "#00e676";
    else if(pm <=100) return "#ffeb3b";
    else if(pm <=150) return "#ff9800";
    else return "#f44336";
}

// Function to get hover message based on PM2.5
function getNote(pm) {
    if(pm <=50) return "Air quality is good! Enjoy your day outdoors 🌞";
    else if(pm <=100) return "Moderate air quality. Consider wearing a mask 😷";
    else if(pm <=150) return "Air is unhealthy for sensitive groups. Limit outdoor activities ⚠️";
    else return "Air is unhealthy! Minimize outdoor exposure 🚫";
}

// Render district boxes
function renderDistricts(filter="") {
    districtList.innerHTML = "";
    districts.filter(d => d.name.toLowerCase().includes(filter.toLowerCase())).forEach(d => {
        const box = document.createElement("div");
        box.className = "district-box";
        box.style.background = getColor(d.pm25);
        box.innerText = `${d.name} - PM2.5: ${d.pm25}`;
        box.setAttribute("title", getNote(d.pm25));
        districtList.appendChild(box);
    });
}
renderDistricts();

// Search functionality
searchBox.addEventListener("input", (e)=> renderDistricts(e.target.value));

/* -------- Mapbox -------- */
const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [101.5, 3.05],
    zoom: 9
});
