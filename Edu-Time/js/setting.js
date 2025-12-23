
    const themeSelect = document.getElementById("theme");

    themeSelect.addEventListener("change", function () {
        const selectedTheme = themeSelect.value;

        if (selectedTheme === "light") {
            document.body.style.backgroundColor = "#f5f5f5";
            document.body.style.color = "#000";
        }

        if (selectedTheme === "dark") {
            document.body.style.backgroundColor = "#222222ff";
            document.body.style.color = "white";
        }

        if (selectedTheme === "blue") {
            document.body.style.backgroundColor = "#216da0ff";
            document.body.style.color = "white";
        }
        if (selectedTheme === "green") {
            document.body.style.backgroundColor = "#2e8b57ff";
            document.body.style.color = "white";
        }
        if (selectedTheme === "purple") {
            document.body.style.backgroundColor = "#800080ff";
            document.body.style.color = "white";
        }
        if (selectedTheme === "orange") {
            document.body.style.backgroundColor = "#ff8c00ff";
            document.body.style.color = "white";
        }
    });

