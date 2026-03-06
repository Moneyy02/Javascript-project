const parent = document.getElementById("parent");

parent.addEventListener('click', (e) => {
    if (e.target !== parent && e.target.id) {
        document.body.style.backgroundColor = e.target.id;
    }
});
