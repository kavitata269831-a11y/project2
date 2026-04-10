const form = document.getElementById("smartForm");
const loader = document.getElementById("loader");
const suggestions = document.getElementById("suggestions");

form.addEventListener("submit", function (e) {

    // form reload stop (AJAX submit)
    e.preventDefault();

    loader.classList.remove("d-none");
    suggestions.innerHTML = "";

    let formData = new FormData(form);

    fetch("/analyze/", {
        method: "POST",
        body: formData,
        headers: {
            "X-CSRFToken": document.querySelector(
                "[name=csrfmiddlewaretoken]"
            ).value
        }
    })
    .then(response => response.json())
    .then(data => {

        loader.classList.add("d-none");

        // suggestions show
        data.suggestions.forEach((item, index) => {
            let li = document.createElement("li");
            li.textContent = item;
            li.style.animationDelay = index * 0.2 + "s";
            suggestions.appendChild(li);
        });

        // ✅ form clear after save
        form.reset();

        // ✅ border reset
        document.querySelectorAll(".input-field").forEach(input => {
            input.style.borderColor = "#ced4da";
        });

        console.log("Data saved successfully ✅");
    })
    .catch(error => {
        loader.classList.add("d-none");
        suggestions.innerHTML = "<li>Server error. Try again.</li>";
        console.error(error);
    });
});