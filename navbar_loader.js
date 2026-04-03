// Wait until the page content is loaded
document.addEventListener("DOMContentLoaded", () => {
    // Path to your navbar.html
    fetch("navbar.html")
        .then(response => {
            if (!response.ok) throw new Error("Navbar HTML not found");
            return response.text();
        })
        .then(html => {
            // Inject navbar into placeholder
            const placeholder = document.getElementById("navbar-placeholder");
            placeholder.innerHTML = html;

            // Re-initialize your navbar JS after injecting
            const searchIcon = document.getElementById("search-icon");
            const searchCancel = document.getElementById("search-cancel");
            const navSearch = document.querySelector(".navsearch");
            const searchInput = document.getElementById("global-search");

            if (searchIcon && searchCancel && navSearch && searchInput) {
                // Open search
                searchIcon.addEventListener("click", () => {
                    navSearch.classList.add("active");
                    searchInput.focus();
                });

                // Cancel search
                searchCancel.addEventListener("click", () => {
                    navSearch.classList.remove("active");
                    searchInput.value = "";
                });
            }
        })
        .catch(error => console.error("Error loading navbar:", error));
});