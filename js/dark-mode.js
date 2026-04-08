const btnDark = document.querySelector(".btn-dark-mode");

if(localStorage.getItem('dark-mode') === 'active'){
    document.body.classList.add('dark-mode');
    btnDark.innerHTML = `
        <i class="fa-regular fa-sun"></i>
        Light Mode`;
}

btnDark.addEventListener('click', () => {
    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains('dark-mode')) {
        localStorage.setItem('dark-mode', 'active');
        btnDark.innerHTML =`
        <i class="fa-regular fa-sun"></i>
        Light Mode`;
    }else{
        localStorage.removeItem('dark-mode');
        btnDark.innerHTML =`
        <i class="fa-regular fa-moon"></i>
        Dark Mode`;
    }
});