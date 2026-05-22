document.addEventListener("DOMContentLoaded", () => {

   
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
           
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.1 });

   
    document.querySelectorAll(".hidden").forEach(el => {
        observer.observe(el);
    });


    
    document.querySelector(".btn").addEventListener("click", () => {
        document.querySelector("#menu").scrollIntoView({ behavior: "smooth" });
    });


    
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault(); 
            
            const sectionId = this.getAttribute('href');
            const targetSection = document.querySelector(sectionId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});