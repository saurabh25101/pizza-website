
    // Select elements
    const searchBar = document.querySelector('.search-bar');
    const menuItems = document.querySelectorAll('.menu-item');

    // Event listener for input
    searchBar.addEventListener('input', () => {
        const searchText = searchBar.value.toLowerCase();

        // Loop through all menu items
        menuItems.forEach(item => {
            const itemName = item.querySelector('h4').textContent.toLowerCase();
            if (itemName.includes(searchText)) {
                item.style.display = 'block'; // Show matching items
            } else {
                item.style.display = 'none'; // Hide non-matching items
            }
        });
    });


