fetch('./starter/data/aboutMeData.json')
    .then(res => res.json())
    .then(data => {
        const aboutMe = document.getElementById("aboutMe");
        if (!aboutMe) return;

        aboutMe.innerHTML = '';

        aboutMe.style.display = "flex";
        aboutMe.style.alignItems = "center";
        aboutMe.style.gap = "20px";

        const p = document.createElement("p");
        p.textContent = data.aboutMe;
        p.style.flex = "1";
        p.style.marginTop = "20px";

        const headshotContainer = document.createElement("div");
        headshotContainer.className = "headshotContainer";
        headshotContainer.style.flex = "1";
        headshotContainer.style.display = "flex";
        headshotContainer.style.alignItems = "flex-start";

        const img = document.createElement("img");
        img.src = data.headshot.replace("../", "./starter/");
        img.style.height = "auto";
        img.style.borderRadius = "10px";

        headshotContainer.appendChild(img);
        aboutMe.appendChild(p);
        aboutMe.appendChild(headshotContainer);

        function updateLayout() {
            const isMobile = window.innerWidth < 768;
            if (isMobile) {
                aboutMe.style.flexDirection = 'column';
                headshotContainer.style.justifyContent = 'center';
                img.style.maxWidth = '100%';
                p.style.alignSelf = 'center';
                p.style.textAlign = 'center';
            } else {
                aboutMe.style.flexDirection = 'row';
                headshotContainer.style.justifyContent = 'flex-end';
                img.style.maxWidth = '50%';
                p.style.alignSelf = 'flex-start';
                p.style.textAlign = 'left';
            }
        }

        updateLayout();
        window.addEventListener('resize', updateLayout);
        try {
            const mq = window.matchMedia('(max-width: 767px)');
            if (mq.addEventListener) mq.addEventListener('change', updateLayout);
            else if (mq.addListener) mq.addListener(updateLayout);
        } catch (e){}
    });