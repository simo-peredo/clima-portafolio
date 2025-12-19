// ===============================
// DATOS SIMULADOS DEL CLIMA (MOCK)
// ===============================
const weatherMock = [
    {
        city: "Talca",
        temperature: 18,
        description: "Nublado",
        icon: "fa-cloud",
        iconModifier: "weather__icon--cloudy"
    },
    {
        city: "Santiago",
        temperature: 22,
        description: "Soleado",
        icon: "fa-sun",
        iconModifier: "weather__icon--sunny"
    },
    {
        city: "Valparaíso",
        temperature: 16,
        description: "Parcialmente nublado",
        icon: "fa-cloud-sun",
        iconModifier: "weather__icon--partly"
    }
];

// =================================
// RENDERIZA LAS TARJETAS DEL CLIMA
// =================================
function renderWeatherCards(data) {
    const container = document.getElementById("weatherCards");

    // Limpia el contenedor (por si se vuelve a llamar)
    container.innerHTML = "";

    data.forEach(item => {
        const col = document.createElement("div");
        col.className = "col-12 col-sm-6 col-md-4 col-lg-3";

        col.innerHTML = `
            <article class="weather__card card h-100 text-center">
                <div class="card-body d-flex flex-column justify-content-center">
                    <div class="weather__icon mb-2">
                        <i class="fa-solid ${item.icon} ${item.iconModifier}"></i>
                    </div>

                    <h2 class="weather__city mt-2">
                        ${item.city}
                    </h2>

                    <p class="weather__temp my-3">
                        ${item.temperature}°
                    </p>

                    <p class="weather__desc">
                        ${item.description}
                    </p>
                </div>
            </article>
        `;

        container.appendChild(col);
    });
}

// =================================
// SIMULA OBTENCIÓN DE DATOS
// =================================
function getWeatherData() {
    // En el futuro aquí irá el fetch a la API real
    renderWeatherCards(weatherMock);
}

// =================================
// INICIALIZACIÓN
// =================================
document.addEventListener("DOMContentLoaded", () => {
    getWeatherData();
});
