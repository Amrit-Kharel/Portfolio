// Projects Data
const projectsData = [
    {
        title: "PLC Programming",
        description: "Developed an automated conveyor system using TwinCAT to optimize material handling.",
        
    },
    {
        title: "PCB Design",
        description: "Designed a temperature sensor interface PCB using KiCad, integrating sensor inputs with microcontroller outputs.",
        
    },
    {
        title: "3D Design",
        description: "Created a 3D model of a grinding machine using Solid Edge, focusing on functionality and precision.",
        
    }
];

// Populate Projects Dynamically
function populateProjects() {
    const projectsGrid = document.querySelector(".projects-grid");
    if (!projectsGrid) return; // Exit if the container is not found

    projectsGrid.innerHTML = ""; // Clear existing content

    projectsData.forEach((project, index) => {
        const projectCard = document.createElement("div");
        projectCard.classList.add("project-card");

        projectCard.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
        `;

        projectsGrid.appendChild(projectCard);
    });
}



// Project Filter
function setupProjectFilter() {
    const filterInput = document.querySelector("#filter-input");

    filterInput.addEventListener("input", (event) => {
        const filterText = event.target.value.toLowerCase();
        const projectCards = document.querySelectorAll(".project-card");

        projectCards.forEach(card => {
            const title = card.querySelector("h3").textContent.toLowerCase();
            const description = card.querySelector("p").textContent.toLowerCase();

            if (title.includes(filterText) || description.includes(filterText)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
}

// Initialize All Functionalities
document.addEventListener("DOMContentLoaded", () => {
    populateProjects();
    setupProjectFilter();
});
