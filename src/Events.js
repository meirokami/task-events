function createButton() {
    const button = document.createElement('button');
    button.textContent = 'Удали меня';
    button.addEventListener('click', () => {
        button.remove();
    });
    document.body.appendChild(button);
}

function createArrList(arr) {
    const ul = document.createElement('ul');

    arr.forEach((text) => {
        const li = document.createElement('li');
        li.textContent = text;

        const setTitle = () => {
            li.setAttribute('title', li.textContent);
        };

        li.addEventListener('mouseover', setTitle);
        li.addEventListener('mouseenter', setTitle);

        ul.appendChild(li);
    });

    document.body.appendChild(ul);
}

function createLink() {
    const link = document.createElement('a');
    link.setAttribute('href', 'https://tensor.ru/');
    link.textContent = 'tensor';

    link.addEventListener(
        'click',
        (event) => {
            event.preventDefault();
            link.textContent += ` ${link.getAttribute('href')}`;
        },
        { once: true },
    );

    document.body.appendChild(link);
}

function createList() {
    const ul = document.createElement('ul');
    const firstLi = document.createElement('li');
    firstLi.textContent = 'Пункт';
    ul.appendChild(firstLi);

    const button = document.createElement('button');
    button.textContent = 'Добавить пункт';

    ul.addEventListener('click', (event) => {
        if (event.target.tagName === 'LI') {
            event.target.textContent += '!';
        }
    });

    button.addEventListener('click', () => {
        const li = document.createElement('li');
        li.textContent = 'Пункт';
        ul.appendChild(li);
    });

    document.body.appendChild(ul);
    document.body.appendChild(button);
}

module.exports = {
    createButton,
    createArrList,
    createLink,
    createList,
};
