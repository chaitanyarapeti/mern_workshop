const form=document.getElementById("userform");
const table=document.getElementById("usertable");
form.addEventListener("submit", function(event) {
      event.preventDefault();

      // Get form values
      const name = document.getElementById("firstname").value;
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;
      const dob = document.getElementById("dob").value;
      const gender = document.getElementById("gender").value;
      const department = document.getElementById("department").value;
      const skills = document.getElementById("skills").value;
       const newRow = table.insertRow();
      newRow.insertCell(0).textContent = name;
      newRow.insertCell(1).textContent = email;
      newRow.insertCell(2).textContent = password;
      newRow.insertCell(3).textContent = dob;
      newRow.insertCell(4).textContent = gender;
      newRow.insertCell(5).textContent = department;
      newRow.insertCell(6).textContent = skills;
      form.reset();
});