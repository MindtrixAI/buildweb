const tabs = document.querySelectorAll(".tab");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
    });
});

document.querySelector(".search-btn").addEventListener("click", () => {
    alert("Search feature coming soon on AG!");
});
