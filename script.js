console.log("Welcome to Muhamed Naeem's Portfolio!");

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        console.log("Navigation clicked");
    });
});