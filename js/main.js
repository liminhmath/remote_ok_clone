document.addEventListener("DOMContentLoaded", function () {

    // ── Hide row button ────────────────────────────────
    document.querySelector(".btn-hide-this").addEventListener("click", function () {
        this.closest("tr").style.display = "none";
    });

// ── Logo Dropdown ──────────────────────────────────
const loginLogoBtn = document.getElementById("login-logo-btn");
const logoDropdown = document.getElementById("logo-dropdown");

loginLogoBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    logoDropdown.classList.toggle("active");
});

document.addEventListener("click", function (e) {
    if (!e.target.closest(".logo")) {
        logoDropdown.classList.remove("active");
    }
});

// ── Search Dropdown ────────────────────────────────
const searchInput    = document.getElementById("search-type");
const searchDropdown = document.getElementById("search-option");
const searchOptions  = document.querySelectorAll(".search-option");

searchInput.addEventListener("focus", function () {
    this.placeholder = "Type...";
    searchDropdown.style.display = "block";
});

searchInput.addEventListener("input", function () {
    const typed = this.value.toLowerCase();
    searchOptions.forEach(function (option) {
        option.style.display = option.textContent.toLowerCase().includes(typed) ? "block" : "none";
    });
});

searchOptions.forEach(function (option) {
    option.addEventListener("click", function () {
        searchInput.value = this.textContent;
        searchDropdown.style.display = "none";
        searchInput.placeholder = "🔍Search"; // reset placeholder after selection
    });
});

document.addEventListener("click", function (e) {
    if (!e.target.closest("#search-type") && !e.target.closest("#search-option")) {
        searchDropdown.style.display = "none";
        searchInput.placeholder = "🔍Search";
    }
});

// ── Location Dropdown ──────────────────────────────
const locationInput    = document.getElementById('location-type');
const locationDropdown = document.getElementById('location-dropdown');
const locationChevron  = document.getElementById('location-chevron-down');

// Toggle open/close
document.querySelector('.location-item').addEventListener('click', (e) => {
    e.stopPropagation();
    locationDropdown.classList.toggle('active');
    locationChevron.classList.toggle('rotated');
});

locationInput.addEventListener('input', function () {
    const typed = this.value.toLowerCase();
    document.querySelectorAll('.location-option').forEach(option => {
        option.style.display = option.textContent.toLowerCase().includes(typed) ? 'block' : 'none';
    });
    // make sure dropdown is open while typing
    locationDropdown.classList.add('active');
});

// Select an option
document.querySelectorAll('.location-option').forEach(option => {
    option.addEventListener('click', (e) => {
        e.stopPropagation();
        locationInput.value = option.textContent.trim();
        locationInput.setAttribute('data-selected', option.getAttribute('data-location'));
        locationDropdown.classList.remove('active');
        locationChevron.classList.remove('rotated');
        document.querySelectorAll('.location-option').forEach(opt => {
            opt.classList.remove('selected');
            opt.style.display = 'block';
        });
        option.classList.add('selected');
    });
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.location')) {
        locationDropdown.classList.remove('active');
        locationChevron.classList.remove('rotated');
        document.querySelectorAll('.location-option').forEach(opt => opt.style.display = 'block');
    }
});

// ── Salary Dropdown ────────────────────────────────
const salaryType    = document.getElementById('salary-type');
const salaryChevron = document.getElementById('salary-chevron-down');
const salaryItem    = document.getElementById('salaryitem');
const salaryRange   = document.getElementById('salary-range');
const salaryData    = document.querySelector('.salary-data');


document.querySelector('.salary').addEventListener('click', (e) => {
    e.stopPropagation();
    salaryItem.classList.toggle('open');
});

salaryRange.addEventListener('click', (e) => {
    e.stopPropagation();
});

salaryRange.addEventListener('input', () => {
    const value = salaryRange.value;
    salaryData.textContent = value == 250 ? '$250k+/year' : `$${value}k/year`;
    salaryType.value       = value == 0 ? '' : `💵 $${value}k+/year`;
    salaryType.placeholder = value == 0 ? '💵 Salary' : '';
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.salary')) {
        salaryItem.classList.remove('open');
    }
});

    // ── Benefits Dropdown ──────────────────────────────
    const benefitsInput    = document.getElementById('benefits-type');
    const benefitsDropdown = document.getElementById('benefits-option');
    const benefitsChevron  = document.getElementById('benefits-chevron-down');

    document.querySelector('.benefits-item').addEventListener('click', () => {
        benefitsDropdown.classList.toggle('active');
        benefitsChevron.classList.toggle('rotated');
    });

    document.querySelectorAll('.benefits-option').forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            const benefitsText = option.textContent.trim();
            benefitsInput.value = benefitsText;
            benefitsInput.setAttribute('data-selected', benefitsText);
            benefitsDropdown.classList.remove('active');
            benefitsChevron.classList.remove('rotated');
            document.querySelectorAll('.benefits-option').forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
        });
    });

    // ── Job Card Dropdown ──────────────────────────────
    document.querySelector('.box-bg-blue-blue').addEventListener('click', function () {
        document.querySelector('.card-dropdown').classList.toggle('open');
    });

    // ── Close ALL dropdowns on outside click ───────────
    document.addEventListener('click', (e) => {

        if (!e.target.closest('.logo')) {
            logoDropdown.classList.remove('active');
        }
        if (!e.target.closest('.location')) {
            locationDropdown.classList.remove('active');
            locationChevron.classList.remove('rotated');
        }
        if (!e.target.closest('.Salary')) {
            salaryItem.classList.remove('open');
        }
        if (!e.target.closest('.benefits')) {
            benefitsDropdown.classList.remove('active');
            benefitsChevron.classList.remove('rotated');
        }
        if (!e.target.closest('#search-type') && !e.target.closest('#search-option')) {
            searchDropdown.style.display = "none";
            searchInput.placeholder = "🔍Search";
        }
    });

});