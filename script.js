const form = document.querySelector("form");
const inputs = document.querySelectorAll("input");
const yearResult = document.getElementById("year-result");
const monthResult = document.getElementById("month-result");
const dayResult = document.getElementById("day-result");

form.addEventListener("submit", (e) => {
  const inputDay = inputs[0].value;
  const inputMonth = inputs[1].value;
  const inputYear = inputs[2].value;

  let allValid = true;

  e.preventDefault();

  inputs.forEach((input, index) => {
    const parent = input.parentElement;
    const errorDisplay = parent.querySelector(".error-msg");
    const value = Number(input.value);

    // Reset State
    parent.classList.remove("error");
    errorDisplay.innerText = "";

    // check empty fields
    if (!input.value) {
      allValid = false;
      parent.classList.add("error");
      errorDisplay.innerText = "This field is required";
      return;
    }

    // check input range
    if (index === 0 && (value < 1 || value > 31)) {
      allValid = false;
      parent.classList.add("error");
      errorDisplay.innerText = "Must be a valid day";
    }
    else if (index === 1 && (value < 1 || value > 12)) {
      allValid = false;
      parent.classList.add("error");
      errorDisplay.innerText = "Must be a valid month";
    }
    else if (index === 2 && value > new Date().getFullYear()) {
      allValid = false;
      parent.classList.add("error");
      errorDisplay.innerText = "Must be in the past";
    }
  });

  if (allValid) {
    const testDate = new Date(inputYear, inputMonth - 1, inputDay);
    if (testDate.getMonth() + 1 !== Number(inputMonth)) {
      allValid = false;
      inputs.forEach(input => input.parentElement.classList.add("error"));
      inputs[0].parentElement.querySelector(".error-msg").innerText = "Must be a valid date";
      return;
    }
  }

  if (allValid) {
    const birthDate = new Date(inputYear, inputMonth - 1, inputDay);
    const today = new Date();
    if (birthDate > today) {
      allValid = false;
      // Show "Must be in the past" error
      inputs.forEach(input => {
        input.parentElement.classList.add("error");
        input.parentElement.querySelector(".error-msg").innerText = "Must be in the past";
      });
    }
  }

  if (allValid) {
    const { years, months, days } = calculateAge(inputYear, inputMonth, inputDay);
    displayResults(years, months, days);
  }
});

const calculateAge = (year, month, day) => {
  let today = new Date();
  let birthDate = new Date(year, month - 1, day);

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    let lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += lastMonth.getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  return { years, months, days };
};

const displayResults = (year, month, day) => {
  yearResult.innerText = year;
  monthResult.innerText = month;
  dayResult.innerText = day;
};
