// Skills Data
const skillsData = [
    {
        category: "Programming",
        skills: "Python, C++, C#, JavaScript, Web Design"
    },
    {
        category: "Automation Tools",
        skills: "PLC Programming (TwinCAT, TIA Portal), MATLAB, LabVIEW"
    },
    {
        category: "Electronics",
        skills: "PCB Design (KiCad, Multisim)"
    },
    {
        category: "CAD Design",
        skills: "Solid Edge, AutoCAD"
    },
    {
        category: "Soft Skills",
        skills: "Teamwork, Problem-Solving, Critical Thinking"
    }
];

// Populate Skills Dynamically
function populateSkills() {
    const skillsGrid = document.querySelector(".skills-grid");
    skillsGrid.innerHTML = ""; // Clear existing content

    skillsData.forEach(skill => {
        const skillCard = document.createElement("div");
        skillCard.classList.add("skill-card");

        skillCard.innerHTML = `
            <h3>${skill.category}</h3>
            <p>${skill.skills}</p>
        `;

        skillsGrid.appendChild(skillCard);
    });
}

// Skill Filter
function setupSkillFilter() {
    const filterInput = document.querySelector("#filter-input");

    filterInput.addEventListener("input", (event) => {
        const filterText = event.target.value.toLowerCase();
        const skillCards = document.querySelectorAll(".skill-card");

        skillCards.forEach(card => {
            const category = card.querySelector("h3").textContent.toLowerCase();
            const skills = card.querySelector("p").textContent.toLowerCase();

            if (category.includes(filterText) || skills.includes(filterText)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
}

// Highlight Skill Card on Hover
function setupSkillHoverEffect() {
    const skillsGrid = document.querySelector(".skills-grid");

    skillsGrid.addEventListener("mouseover", (event) => {
        if (event.target.closest(".skill-card")) {
            event.target.closest(".skill-card").classList.add("highlight");
        }
    });

    skillsGrid.addEventListener("mouseout", (event) => {
        if (event.target.closest(".skill-card")) {
            event.target.closest(".skill-card").classList.remove("highlight");
        }
    });
}

// Initialize All Functionalities
document.addEventListener("DOMContentLoaded", () => {
    populateSkills();
    setupSkillFilter();
    setupSkillHoverEffect();
});
