document.addEventListener("DOMContentLoaded", function () {

    // Auto Catalogue Count
    var total = document.querySelectorAll(".catalogue").length;
    document.getElementById("catalogue-count").innerText =
        total + " Catalogues";

    // Search Function
    var searchInput = document.getElementById("searchInput");

    searchInput.addEventListener("keyup", function () {

        var filter = searchInput.value.toLowerCase();
        var cards = document.querySelectorAll(".catalogue");

        cards.forEach(function (card) {

            var title = card.querySelector("h3").innerText.toLowerCase();

            if (title.includes(filter)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});