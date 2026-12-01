// Logo dropdown - new structure
const logoDropdown = document.getElementById('logo-dropdown');
const logoWrapper = document.querySelector('.logo');

logoWrapper.addEventListener('click', function(e) {
    e.stopPropagation();
    logoDropdown.classList.toggle('active');
});

document.addEventListener('click', function(e) {
    if (!e.target.closest('.logo')) {
        logoDropdown.classList.remove('active');
    }
});