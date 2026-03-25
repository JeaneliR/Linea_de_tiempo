const events = document.querySelectorAll(".timeline-event");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;

function updateTimeline() {
    events.forEach((event, index) => {
        event.classList.remove("active");
        if (index === currentIndex) {
            event.classList.add("active");
        }
    });

    // Control de botones
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === events.length - 1;
}

nextBtn.addEventListener("click", () => {
    if (currentIndex < events.length - 1) {
        currentIndex++;
        updateTimeline();
    }
});

prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateTimeline();
    }
});

// Inicializar
updateTimeline();