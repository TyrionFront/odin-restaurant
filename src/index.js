import './styles.css';
import { loadHome } from './home.js';
import { loadMenu } from './menu.js';
import { loadContact } from './contact.js';

const content = document.getElementById('content');
const navBtns = document.querySelectorAll('.nav-btn');

const tabModules = {
    home: loadHome,
    menu: loadMenu,
    contact: loadContact,
};

const clearContent = () => {
    content.innerHTML = '';
};

const setActiveBtn = (activeTab) => {
    navBtns.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.tab === activeTab);
    });
};

navBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        clearContent();
        setActiveBtn(tab);
        tabModules[tab]();
    });
});

loadHome();
