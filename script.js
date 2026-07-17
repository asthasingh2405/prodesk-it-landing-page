
const themeToggle = document.getElementById('theme-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');
const navbar = document.getElementById('navbar');


themeToggle.addEventListener('click', () => {
    // Tailwind Engine Rule: Root element (<html>) par 'dark' class toggle hoti hai
    document.documentElement.classList.toggle('dark');
    
    
    if (document.documentElement.classList.contains('dark')) {
        themeToggle.textContent = '☀️ Light Mode';
        // Optional: LocalStorage sync for high performance audit retention
        localStorage.setItem('prodesk-theme', 'dark');
    } else {
        themeToggle.textContent = '🌙 Dark Mode';
        localStorage.setItem('prodesk-theme', 'light');
    }
});


if (localStorage.getItem('prodesk-theme') === 'dark' || 
    (!('prodesk-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
    themeToggle.textContent = '☀️ Light Mode';
} else {
    document.documentElement.classList.remove('dark');
    themeToggle.textContent = '🌙 Dark Mode';
}


window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        
        navbar.classList.add('fixed', 'top-0', 'left-0', 'shadow-md', 'backdrop-blur-md', 'bg-white/80', 'dark:bg-[#121212]/80');
    } else {
        
        navbar.classList.remove('fixed', 'top-0', 'left-0', 'shadow-md', 'backdrop-blur-md', 'bg-white/80', 'dark:bg-[#121212]/80');
    }
});


mobileMenu.addEventListener('click', () => {
    // Tailwind dynamic space class toggle for display mechanics
    navLinks.classList.toggle('hidden');
    navLinks.classList.toggle('flex');
    navLinks.classList.toggle('flex-col');
    navLinks.classList.toggle('absolute');
    navLinks.classList.add('top-16', 'left-0', 'w-full', 'bg-white', 'dark:bg-[#121212]', 'p-6', 'border-b', 'border-gray-200', 'dark:border-gray-800');
});