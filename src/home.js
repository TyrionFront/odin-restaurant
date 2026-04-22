const loadHome = () => {
    const content = document.getElementById("content");

    const wrapper = document.createElement("div");
    wrapper.className = "home-page";

    const hero = document.createElement("section");
    hero.className = "hero";

    const heroImg = document.createElement("img");
    heroImg.src =
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=80";
    heroImg.alt = "La Piazza restaurant interior";
    heroImg.className = "hero-img";

    const heroContent = document.createElement("div");
    heroContent.className = "hero-content";

    const subtitle = document.createElement("p");
    subtitle.className = "hero-subtitle";
    subtitle.textContent = "Authentic Italian Cuisine";

    const h1 = document.createElement("h1");
    h1.textContent = "La Piazza";

    const heroText = document.createElement("p");
    heroText.textContent =
        "Experience the warmth of Italy right in the heart of the city. Fresh ingredients, timeless recipes, and a passion for food that runs through every dish we serve.";

    const cta = document.createElement("button");
    cta.className = "btn-primary";
    cta.textContent = "View Our Menu";
    cta.addEventListener("click", () => {
        document.querySelector('[data-tab="menu"]').click();
    });

    heroContent.append(subtitle, h1, heroText, cta);
    hero.append(heroImg, heroContent);

    const features = document.createElement("section");
    features.className = "features";

    const featureData = [
        {
            icon: "🌿",
            title: "Fresh Ingredients",
            text: "We source locally grown produce and import the finest Italian staples daily to ensure every plate bursts with flavour.",
        },
        {
            icon: "👨‍🍳",
            title: "Master Chefs",
            text: "Our team of experienced chefs trained across Naples, Bologna, and Rome bring authentic techniques to your table.",
        },
        {
            icon: "🍷",
            title: "Curated Wine List",
            text: "Explore our handpicked selection of Italian wines — from bold Barolo to crisp Pinot Grigio — paired perfectly with every course.",
        },
    ];

    featureData.forEach(({ icon, title, text }) => {
        const card = document.createElement("div");
        card.className = "feature-card";

        const iconEl = document.createElement("div");
        iconEl.className = "icon";
        iconEl.textContent = icon;

        const cardTitle = document.createElement("h3");
        cardTitle.textContent = title;

        const cardText = document.createElement("p");
        cardText.textContent = text;

        card.append(iconEl, cardTitle, cardText);
        features.appendChild(card);
    });

    wrapper.append(hero, features);
    content.appendChild(wrapper);
};

export { loadHome };
