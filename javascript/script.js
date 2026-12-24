fetch("navbar.html")
.then(response => response.text())
.then(data => {

    document.getElementById("navbarContainer").innerHTML = data;

    let currentPage = document.body.id;

    if (currentPage == "dashboardPage") {

        document.getElementById("dashboardNav").classList.add("nav-component-active");

    } else if (currentPage == "customersPage") {

        document.getElementById("customersNav").classList.add("nav-component-active");

    } else if (currentPage == "productsPage") {

        document.getElementById("productsNav").classList.add("nav-component-active");

    } else if (currentPage == "ordersPage") {

        document.getElementById("ordersNav").classList.add("nav-component-active");

    }

});