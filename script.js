

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const videoCards = document.querySelectorAll(".video-card");
const categories = document.querySelectorAll(".category");

// SEARCH FUNCTION
function searchVideos() {

    const searchText = searchInput.value.toLowerCase().trim();

    videoCards.forEach(card => {

        const title = card.querySelector("h3").textContent.toLowerCase();
        const channel = card.querySelectorAll("p")[0].textContent.toLowerCase();

        if (title.includes(searchText) || channel.includes(searchText)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }

    });
}

searchBtn.addEventListener("click", searchVideos);

searchInput.addEventListener("input", searchVideos);

// CATEGORY FILTER
categories.forEach(category => {

    category.addEventListener("click", () => {

        categories.forEach(btn => btn.classList.remove("active"));

        category.classList.add("active");

        const selectedCategory = category.textContent.trim();

        videoCards.forEach(card => {

            if (
                selectedCategory === "All" ||
                card.dataset.category === selectedCategory
            ) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

        searchInput.value = "";

    });

});
