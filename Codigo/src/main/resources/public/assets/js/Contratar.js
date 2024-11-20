document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('input[name="sortingprice"]').forEach(radio => {
        radio.addEventListener('change', function () {
            console.log("receba: " + this.value);
        });
    });
    document.querySelectorAll('input[name="sortingservices"]').forEach(radio => {
        radio.addEventListener('change', function () {
            console.log("receba: " + this.value);
        });
    });
})