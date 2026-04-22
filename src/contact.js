const loadContact = () => {
    const content = document.getElementById('content');

    const wrapper = document.createElement('div');
    wrapper.className = 'contact-page';

    const header = document.createElement('div');
    header.className = 'section-header';

    const title = document.createElement('h2');
    title.textContent = 'Contact Us';

    const divider = document.createElement('div');
    divider.className = 'divider';

    const subtitle = document.createElement('p');
    subtitle.textContent =
        'We would love to hear from you. Make a reservation or send us a message and we will get back to you shortly.';

    header.append(title, divider, subtitle);
    wrapper.appendChild(header);

    const contactWrapper = document.createElement('div');
    contactWrapper.className = 'contact-wrapper';

    const infoSection = document.createElement('div');
    infoSection.className = 'contact-info';

    const infoTitle = document.createElement('h2');
    infoTitle.textContent = 'Find Us';
    infoSection.appendChild(infoTitle);

    const details = [
        {
            icon: '📍',
            label: 'Address',
            text: '42 Via Roma, Florence\nItaly, 50121',
        },
        {
            icon: '🕐',
            label: 'Opening Hours',
            text: 'Mon–Fri: 12:00 – 22:30\nSat–Sun: 11:00 – 23:00',
        },
        {
            icon: '📞',
            label: 'Phone',
            text: '+39 055 123 4567',
        },
        {
            icon: '✉️',
            label: 'Email',
            text: 'info@lapiazza.it',
        },
    ];

    details.forEach(({ icon, label, text }) => {
        const detail = document.createElement('div');
        detail.className = 'contact-detail';

        const iconEl = document.createElement('span');
        iconEl.className = 'detail-icon';
        iconEl.textContent = icon;

        const textGroup = document.createElement('div');

        const labelEl = document.createElement('h4');
        labelEl.textContent = label;

        const textEl = document.createElement('p');
        textEl.textContent = text;

        textGroup.append(labelEl, textEl);
        detail.append(iconEl, textGroup);
        infoSection.appendChild(detail);
    });

    const formSection = document.createElement('div');
    formSection.className = 'contact-form-section';

    const formTitle = document.createElement('h2');
    formTitle.textContent = 'Make a Reservation';
    formSection.appendChild(formTitle);

    const form = document.createElement('form');
    form.className = 'contact-form';
    form.noValidate = true;

    const fields = [
        { label: 'Full Name', type: 'text', id: 'name', placeholder: 'Giovanni Rossi' },
        { label: 'Email Address', type: 'email', id: 'email', placeholder: 'giovanni@example.com' },
        { label: 'Phone Number', type: 'tel', id: 'phone', placeholder: '+39 000 000 0000' },
        { label: 'Date', type: 'date', id: 'date', placeholder: '' },
    ];

    fields.forEach(({ label, type, id, placeholder }) => {
        const group = document.createElement('div');
        group.className = 'form-group';

        const labelEl = document.createElement('label');
        labelEl.htmlFor = id;
        labelEl.textContent = label;

        const input = document.createElement('input');
        input.type = type;
        input.id = id;
        input.name = id;
        input.placeholder = placeholder;

        group.append(labelEl, input);
        form.appendChild(group);
    });

    const guestsGroup = document.createElement('div');
    guestsGroup.className = 'form-group';

    const guestsLabel = document.createElement('label');
    guestsLabel.htmlFor = 'guests';
    guestsLabel.textContent = 'Number of Guests';

    const guestsSelect = document.createElement('select');
    guestsSelect.id = 'guests';
    guestsSelect.name = 'guests';

    ['1', '2', '3', '4', '5', '6', '7', '8+'].forEach((val) => {
        const option = document.createElement('option');
        option.value = val;
        option.textContent = val === '8+' ? '8 or more' : `${val} ${val === '1' ? 'guest' : 'guests'}`;
        guestsSelect.appendChild(option);
    });

    guestsGroup.append(guestsLabel, guestsSelect);
    form.appendChild(guestsGroup);

    const messageGroup = document.createElement('div');
    messageGroup.className = 'form-group';

    const messageLabel = document.createElement('label');
    messageLabel.htmlFor = 'message';
    messageLabel.textContent = 'Special Requests';

    const textarea = document.createElement('textarea');
    textarea.id = 'message';
    textarea.name = 'message';
    textarea.placeholder = 'Allergies, dietary requirements, special occasions…';

    messageGroup.append(messageLabel, textarea);
    form.appendChild(messageGroup);

    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'btn-primary';
    submitBtn.textContent = 'Send Reservation';

    submitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        submitBtn.textContent = '✓ Request Sent!';
        submitBtn.disabled = true;
        submitBtn.style.background = '#2e7d32';
    });

    form.appendChild(submitBtn);
    formSection.appendChild(form);

    contactWrapper.append(infoSection, formSection);
    wrapper.appendChild(contactWrapper);
    content.appendChild(wrapper);
};

export { loadContact };
