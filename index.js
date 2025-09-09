function submitForm() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if (name === "" || email === "") {
    alert("Please fill out required fields (Name & Email).");
    return;
  }

  alert("Form submitted successfully!");
}