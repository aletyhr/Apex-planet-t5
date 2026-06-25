const search = document.getElementById("search");

search.addEventListener("keyup", function () {
  let filter = search.value.toLowerCase();
  let books = document.querySelectorAll(".book");

  books.forEach((book) => {
    let text = book.textContent.toLowerCase();

    if (text.includes(filter)) {
      book.style.display = "block";
    } else {
      book.style.display = "none";
    }
  });
});

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value;

  localStorage.setItem("username", name);

  alert("Form Submitted Successfully!");
});
