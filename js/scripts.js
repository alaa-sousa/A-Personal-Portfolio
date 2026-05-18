const loadScripts = (src) => {
    const script = document.createElement("script");
    script.src = src;
    document.body.appendChild(script);
};

document.addEventListener("DOMContentLoaded", () => {
    loadScripts("./js/aboutMe.js");
    loadScripts("./js/projects.js");
    loadScripts("./js/contact.js");
});