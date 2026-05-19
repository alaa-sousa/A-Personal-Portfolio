const projectList = document.getElementById("projectList");
const projectSection = document.getElementById("projectSection");
const spotlight = document.getElementById("projectSpotlight");
const titleBox = document.getElementById("spotlightTitles");

const upArrow = document.querySelector(".arrow-left");
const downArrow = document.querySelector(".arrow-right");

const isMobile = () => window.innerWidth <= 768;

function setLayout() {
    if (!projectList || !projectSection) return;

    projectSection.style.display = "flex";
    projectSection.style.gap = isMobile() ? "12px" : "20px";

    if (isMobile()) {
        projectSection.style.flexDirection = "column";

        projectList.style.display = "flex";
        projectList.style.flexDirection = "row";
        projectList.style.flexWrap = "nowrap";
        projectList.style.overflowX = "auto";
        projectList.style.overflowY = "hidden";
        projectList.style.width = "100%";
        projectList.style.padding = "10px 5px";
        projectList.style.gap = "12px";
    } else {
        projectSection.style.flexDirection = "row";

        projectList.style.display = "flex";
        projectList.style.flexDirection = "column";
        projectList.style.overflowY = "auto";
        projectList.style.overflowX = "hidden";
        projectList.style.width = "250px";
        projectList.style.height = "600px";
        projectList.style.padding = "10px";
        projectList.style.gap = "15px";
    }
}

function createCard(project) {
    const card = document.createElement("div");
    card.className = "projectCard";

    const size = isMobile()
        ? { w: "100px", h: "100px" }
        : { w: "100%", h: "150px" };

    Object.assign(card.style, {
        width: size.w,
        minHeight: size.h,
        borderRadius: "12px",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        padding: "12px",
        color: "white",
        transition: "0.3s",
        filter: "grayscale(100%)",
        opacity: "0.7",
        flexShrink: "0"
    });

    const img = project.card_image || project.spotlight_image;

    if (img) {
        const path = img.replace("../", "./starter/");
        card.style.background =
            `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.8)), url(${path}) center/cover`;
    } else {
        const colors = ["#3498db", "#e74c3c", "#2ecc71", "#f39c12", "#9b59b6"];
        const hash = project.project_name.charCodeAt(0) % colors.length;
        card.style.background = `linear-gradient(135deg, ${colors[hash]} 0%, ${colors[(hash + 1) % colors.length]} 100%)`;
    }

    card.innerHTML = `<h4 style="margin:0;font-size:0.85rem">${project.project_name}</h4>`;

    const lightUp = () => {
        card.style.filter = "grayscale(0%)";
        card.style.opacity = "1";
    };

    const dim = () => {
        if (!card.classList.contains("active")) {
            card.style.filter = "grayscale(100%)";
            card.style.opacity = "0.7";
        }
    };

    card.addEventListener('mouseenter', lightUp);
    card.addEventListener('mouseleave', dim);
    card.addEventListener('touchstart', lightUp, { passive: true });

    card.onclick = () => setActive(project, card);

    return card;
}

function setActive(project, card) {
    document.querySelectorAll(".projectCard").forEach(c => {
        c.classList.remove("active");
        c.style.filter = "grayscale(100%)";
        c.style.opacity = "0.7";
    });

    card.classList.add("active");
    card.style.filter = "grayscale(0%)";
    card.style.opacity = "1";

    updateSpotlight(project);
}

function updateSpotlight(project) {
    if (!spotlight || !titleBox) return;

    Object.assign(spotlight.style, {
        minHeight: "400px",
        borderRadius: "15px",
        padding: "30px",
        display: "flex",
        flexDirection: "column",
        color: "white",
        backgroundSize: "cover",
        backgroundPosition: "center"
    });

    const img = project.spotlight_image || project.card_image;

    if (img) {
        const path = img.replace("../", "./starter/");
        spotlight.style.backgroundImage =
            `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${path})`;
    } else {
        const colors = ["#3498db", "#e74c3c", "#2ecc71", "#f39c12", "#9b59b6"];
        const hash = project.project_name.charCodeAt(0) % colors.length;
        spotlight.style.backgroundImage = `linear-gradient(135deg, ${colors[hash]} 0%, ${colors[(hash + 1) % colors.length]} 100%)`;
    }

    titleBox.innerHTML = `
        <h2>${project.project_name}</h2>
        <p>${project.long_description || ""}</p>
        <a href="${project.url || '#'}" target="_blank">See more...</a>
    `;
}

function scroll(amount) {
    projectList.scrollBy({
        left: isMobile() ? amount : 0,
        top: isMobile() ? 0 : amount,
        behavior: "smooth"
    });
}

function updateArrows() {
    if (!upArrow || !downArrow || !projectSection) return;

    upArrow.innerHTML = isMobile() ? "❮" : "▲";
    downArrow.innerHTML = isMobile() ? "❯" : "▼";

    const baseStyle = {
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        background: "#333",
        color: "white",
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    };

    Object.assign(upArrow.style, baseStyle);
    Object.assign(downArrow.style, baseStyle);

    if (upArrow.parentNode !== projectSection)
        projectSection.appendChild(upArrow);

    if (downArrow.parentNode !== projectSection)
        projectSection.appendChild(downArrow);

    projectSection.insertBefore(upArrow, projectList);
    projectSection.insertBefore(downArrow, projectList);

    if (isMobile()) {
        projectSection.style.flexDirection = "column";
        projectSection.style.alignItems = "center";

        upArrow.style.margin = "10px 5px";
        downArrow.style.margin = "10px 5px";

        upArrow.style.display = "inline-flex";
        downArrow.style.display = "inline-flex";

        upArrow.style.order = 2;
        downArrow.style.order = 3;
        projectList.style.order = 4;

    } else {
        projectSection.style.flexDirection = "row";

        upArrow.style.margin = "0 10px";
        downArrow.style.margin = "0 10px";

        upArrow.style.display = "flex";
        downArrow.style.display = "flex";

        spotlight.style.order = 1;
        upArrow.style.order = 2;
        downArrow.style.order = 3;
        projectList.style.order = 4;
    }
}

if (upArrow && downArrow) {
    upArrow.onclick = () => scroll(-250);
    downArrow.onclick = () => scroll(250);

    updateArrows();
    window.addEventListener("resize", updateArrows);
}

fetch("./starter/data/projectsData.json")
    .then(r => r.json())
    .then(data => {
        projectList.innerHTML = "";
        data.forEach((p, index) => {
            const card = createCard(p);
            projectList.appendChild(card);
            
            if (index === 0) {
                card.classList.add("active");
                card.style.filter = "grayscale(0%)";
                card.style.opacity = "1";
                updateSpotlight(p);
            }
        });
    });

setLayout();
window.addEventListener("resize", setLayout);