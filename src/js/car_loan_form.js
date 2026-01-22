// on carloan details submit
const form = document.getElementById("car_loan_form");
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const formData = new FormData(form);
  const data = {};
  formData.forEach((value, key) => {
    // handle multiple values (like checkboxes with same name)
    if (data[key]) {
      if (Array.isArray(data[key])) {
        data[key].push(value);
      } else {
        data[key] = [data[key], value];
      }
    } else {
      data[key] = value;
    }
  });

  console.log(data);
});
