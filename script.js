const form = document.querySelector('form');
const inputs = document.querySelectorAll('input');
console.log(form);

form.addEventListener('submit', (e) => {
  e.preventDefault();

  inputs.forEach(input => {
    const parent = input.parentElement;
    const errorDisplay = parent.querySelector('.error-msg');

    if (!input.value) {
      parent.classList.add('error');
      errorDisplay.innerText = "This field is required";
    } else {
      parent.classList.remove('error');
      errorDisplay.innerText = "";
    }
  });
});
