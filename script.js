const tombol = document.querySelector('.card-body button');
const status = document.querySelector('.card-body span');

tombol.addEventListener('click', function() {
    if (status.textContent === "Aktif PKL") {
        status.textContent = "Selesai PKL";
        status.style.color = "red";
    } else {
        status.textContent = "Aktif PKL";
        status.style.color = "green"
    }
});