console.group(`task 1`);
// 1
const body = document.querySelector('body');
console.log(body);

// 2
const mainTitle = document.querySelector(`#title`);
console.log(mainTitle);
// 3
const list = document.querySelector(`.list`);
console.log(list);
// 4
const topic = document.querySelectorAll('[data-topic]');
console.log(topic);

// 5
const firstTopic = topic[0];
console.log(firstTopic);

// 6
const lastTopic = topic[topic.length - 1];
console.log(lastTopic);

// 7
const h1 = document.querySelector('h1');
const h1Neighbor = h1.nextElementSibling;
console.log(h1Neighbor);

// 8
const h3 = document.querySelectorAll('h3');
console.log(h3);

// 9
h3.forEach(h => h.classList.add('active'));

// 10, 11
const liNavigation = document.querySelector('li[data-topic="navigation"]');
console.log(liNavigation);
liNavigation.style.backgroundColor = 'yellow';

// 12
const pLiNavigation = liNavigation.querySelector('p')
pLiNavigation.textContent = "Я змінив тут текст!";

// 13,14
const currentTopic = 'manipulation';
const dataTopic = document.querySelector(`[data-topic="${currentTopic}"]`);
dataTopic.style.backgroundColor = "blue";

// 15
const completedTitle = document.querySelector('.completed');
console.log(completedTitle);

// 16
const li = completedTitle.parentElement;
li.remove();

// 17
const header = document.querySelector('h1');
const p = document.createElement('p');
p.textContent = "Об'єктна модель документа (Document Object Model)";
header.insertAdjacentElement('afterend', p);

// 18
const listElement = document.querySelector(`.list`);

const newLi = document.createElement(`li`);
const newH3 = document.createElement(`h3`);
newH3.textContent = "Властивість innerHTML";

const newP = document.createElement(`p`);
newP.textContent = "Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу";

newLi.append(newH3, newP);
listElement.append(newLi);

// 19
const markup = `<li>
<h3>Властивість innerHTML</h3>
<p>Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу.</p>
</li>`;
listElement.insertAdjacentHTML(`beforeend`, markup);

// 20
listElement.replaceChildren();
console.groupEnd();

console.group(`task 2`);
const number = document.querySelector(`.number-container`);
for (let i = 1; i <= 100; i++) {
  const block = document.createElement(`div`);
  block.classList.add(`number`);
  block.textContent = i;

  if (i % 2 === 0) {
    block.style.backgroundColor = 'green';
    block.classList.add(`even`);
  } else {
    block.style.backgroundColor = 'yellow';
    block.classList.add(`odd`);
  }

  number.append(block);
}
console.groupEnd();

console.group(`task 3`);
const input = document.querySelector('.js-username-input');

input.addEventListener('input', onInput);

function onInput(e) {
  const value = e.target.value.trim();
  const nameOutput = document.querySelector('.js-username-output');
  nameOutput.textContent = value || 'Anonymous';

  if (value === '') {
    e.target.classList.remove('success', 'error');
    return;
  }

  e.target.classList.remove('success', 'error');

  if (value.length >= 6) {
    e.target.classList.add('success');
  } else {
    e.target.classList.add('error');
  }
}

input.addEventListener(`focus`, onFocus);

function onFocus(e) {
  const value = e.target.value.trim();

  if (value.length === 0) {
    e.target.style.outline = `3px solid red`;
  } else { 
    e.target.style.outline = `3px solid green`;
  }
}

input.addEventListener('blur', onBlur);

function onBlur(e) {
  const value = e.target.value.trim();

  if (value.length === 0) {
    e.target.style.outline = '3px solid red';
  } else {
    e.target.style.outline = '3px solid lime';
  }
}

const form = input.form;
const checkbox = form.querySelector('input[type="checkbox"]');
form.addEventListener('submit', onSubmit);

function onSubmit(e) {
  e.preventDefault();
  const name = input.value.trim();
  const agreed = checkbox.checked;

  if (!name || !agreed) {
    alert('Please enter a name and agree to the terms.');
    return;
  }

  const userData = { userName: name };
  console.log(userData);

  form.reset();

  const nameOutput = document.querySelector('.js-username-output');
  nameOutput.textContent = 'Anonymous';

  input.classList.remove('success', 'error');
  input.style.outline = '';
}
console.groupEnd();

console.group('task 4');
const box = document.querySelector('.box');
const increase = document.querySelector('.js-increase');
const decrease = document.querySelector('.js-decrease');

let size = parseInt(getComputedStyle(box).width);

increase.addEventListener('click', onIncrease);
decrease.addEventListener('click', onDecrease);

function onIncrease() {
size += 20;
box.style.width = `${size}px`;
box.style.height = `${size}px`;
}

function onDecrease() {
if (size > 20) {
    size -= 20;
    box.style.width = `${size}px`;
    box.style.height = `${size}px`;
}
}
console.groupEnd();