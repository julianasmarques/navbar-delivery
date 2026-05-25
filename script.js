// Seleciona o botão do menu e a lista de links
const menuIcon = document.getElementById('menu-icon');
const navLinks = document.getElementById('nav-links');

// Adiciona o evento de clique no ícone
menuIcon.addEventListener('click', () => {
    // A função toggle adiciona a classe 'active' se ela não existir, e a remove se existir
    navLinks.classList.toggle('active');
});