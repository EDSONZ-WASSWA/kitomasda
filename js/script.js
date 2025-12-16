
const currentYear = new Date().getFullYear();
document.querySelectorAll('#year').forEach(el => el.textContent = currentYear);

document.addEventListener('DocumentLoaded',()=>{
    const currentPage = window.location.pathname.split('/').pop() ||'index.html';
    document.querySelectorAll('nav a').forEach(link=>{
        if(link.getAttribute('href')===currentPage){
            link.classList.add('active');
        }
    })
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            e.preventDefault();
            document.querySelector(anchor.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        });
    });