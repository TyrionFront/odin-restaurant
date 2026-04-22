const menuData = [
    {
        category: 'Antipasti',
        items: [
            {
                name: 'Bruschetta al Pomodoro',
                description: 'Toasted sourdough with fresh tomatoes, basil, garlic, and extra-virgin olive oil.',
                price: '$9',
                img: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=600&q=80',
            },
            {
                name: 'Burrata e Prosciutto',
                description: 'Creamy burrata cheese served with aged prosciutto di Parma and honeydew melon.',
                price: '$15',
                img: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=600&q=80',
            },
            {
                name: 'Carpaccio di Manzo',
                description: 'Thinly sliced beef tenderloin with rocket, capers, Parmigiano shavings, and lemon oil.',
                price: '$17',
                img: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80',
            },
        ],
    },
    {
        category: 'Pasta',
        items: [
            {
                name: 'Spaghetti Carbonara',
                description: 'Classic Roman pasta with guanciale, Pecorino Romano, egg yolk, and black pepper.',
                price: '$22',
                img: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&q=80',
            },
            {
                name: 'Tagliatelle al Ragù',
                description: 'House-made tagliatelle with slow-cooked Bolognese ragù and Parmigiano Reggiano.',
                price: '$24',
                img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&q=80',
            },
            {
                name: 'Pappardelle ai Funghi',
                description: 'Wide ribbon pasta with wild porcini mushrooms, truffle oil, and fresh thyme.',
                price: '$26',
                img: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=600&q=80',
            },
        ],
    },
    {
        category: 'Secondi',
        items: [
            {
                name: 'Bistecca Fiorentina',
                description: '28-day aged T-bone steak grilled over wood fire, served with rosemary potatoes.',
                price: '$52',
                img: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=600&q=80',
            },
            {
                name: 'Branzino al Limone',
                description: 'Pan-seared sea bass fillet with lemon caper butter, asparagus, and cherry tomatoes.',
                price: '$38',
                img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=80',
            },
            {
                name: 'Pollo alla Parmigiana',
                description: 'Breaded chicken breast baked with San Marzano tomato sauce and melted mozzarella.',
                price: '$28',
                img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600&q=80',
            },
        ],
    },
    {
        category: 'Dolci',
        items: [
            {
                name: 'Tiramisù',
                description: 'Classic tiramisù with mascarpone cream, espresso-soaked ladyfingers, and cocoa.',
                price: '$11',
                img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80',
            },
            {
                name: 'Panna Cotta',
                description: 'Silky vanilla panna cotta with a wild berry compote and fresh mint.',
                price: '$10',
                img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80',
            },
        ],
    },
];

const loadMenu = () => {
    const content = document.getElementById('content');

    const wrapper = document.createElement('div');
    wrapper.className = 'menu-page';

    const header = document.createElement('div');
    header.className = 'section-header';

    const title = document.createElement('h2');
    title.textContent = 'Our Menu';

    const divider = document.createElement('div');
    divider.className = 'divider';

    const subtitle = document.createElement('p');
    subtitle.textContent =
        'Every dish is crafted with seasonal produce and time-honoured Italian tradition. Buon appetito!';

    header.append(title, divider, subtitle);
    wrapper.appendChild(header);

    menuData.forEach(({ category, items }) => {
        const section = document.createElement('div');
        section.className = 'menu-category';

        const categoryTitle = document.createElement('h3');
        categoryTitle.textContent = category;
        section.appendChild(categoryTitle);

        const grid = document.createElement('div');
        grid.className = 'menu-grid';

        items.forEach(({ name, description, price, img }) => {
            const card = document.createElement('div');
            card.className = 'menu-item';

            const image = document.createElement('img');
            image.src = img;
            image.alt = name;
            image.loading = 'lazy';

            const info = document.createElement('div');
            info.className = 'menu-item-info';

            const itemHeader = document.createElement('div');
            itemHeader.className = 'menu-item-header';

            const itemName = document.createElement('h4');
            itemName.textContent = name;

            const itemPrice = document.createElement('span');
            itemPrice.className = 'price';
            itemPrice.textContent = price;

            const itemDesc = document.createElement('p');
            itemDesc.textContent = description;

            itemHeader.append(itemName, itemPrice);
            info.append(itemHeader, itemDesc);
            card.append(image, info);
            grid.appendChild(card);
        });

        section.appendChild(grid);
        wrapper.appendChild(section);
    });

    content.appendChild(wrapper);
};

export { loadMenu };
