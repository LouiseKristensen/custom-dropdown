const selected = document.querySelector('.dropdown-selected');
const list = document.querySelector('.dropdown-list');
const options = list.querySelectorAll('li');

selected.addEventListener('click', () => {
  list.classList.toggle('hidden'); 
});

options.forEach(option => {
  option.addEventListener('click', () => {
    options.forEach(o => o.classList.remove('icon'));
    option.classList.add('icon'); 

    selected.textContent = option.textContent; 
    list.classList.add('hidden'); 
  });
});