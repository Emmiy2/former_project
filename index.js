document.querySelector(".navigation .icon").addEventListener("click", function () {

    document.getElementById('linksCon').classList.toggle('active');

    if (this.classList.contains('fa-bars')) {

        this.classList.replace('fa-bars', 'fa-xmark');

    } else {

        this.classList.replace('fa-xmark', 'fa-bars');

    }


});

function countUp(element, targetValue, duration = 2000) {

    let startValue = 0;

    const stepTime = Math.abs(Math.floor(duration / targetValue));

    const interval = setInterval(function () {

        startValue += 1;

        if (startValue >= "1000") {

            element.textContent = `${startValue} K + `;

        } else {

            element.textContent = `${startValue} +`;
        }


        if (startValue >= targetValue) {

            clearInterval(interval);

            if (startValue >= "1000") {

                element.textContent = `${startValue} K + `;

            } else {

                element.textContent = `${startValue} +`;
            }
        }

    }, stepTime);

}

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".links li a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        document.querySelector("#linksCon").classList.remove("active");
    });

});

const scrollToTopBtn = document.querySelector(".scrollBtn");

const elements = document.querySelectorAll(".home .larImg,.lilPop,.fromLeft,.fromRight,.fromTop,.fromBottom,#projectCompleted,#trusted,.fromTop-right,.card,.portfolio .flex");

let observer = new IntersectionObserver((entries, observer) => {

    entries.filter(e => e.isIntersecting).forEach(entry => {

        entry.target.classList.add("show");

        if (entry.target.id === "projectCompleted") {

            countUp(document.getElementById("projectCompleted"), 700);

        } else if (entry.target.id === "trusted") {

            countUp(document.getElementById("trusted"), 500);

        }

        observer.unobserve(entry.target);

    });

});

scrollToTopBtn.onclick = () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

function sectionActive() {

    let scrollPos = window.scrollY + 100;

    sections.forEach(section => {

        if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {

            navLinks.forEach(link => {

                link.classList.remove("active");

                document.querySelector(`.links li a[href = "#${section.id}"]`).classList.add("active");

            });
        }

    });

}


window.onload = () => {

    elements.forEach(el => observer.observe(el));

    sectionActive();

}

window.onscroll = () => {

    document.querySelector(".header").classList.toggle("topper", window.scrollY > 100);

    scrollToTopBtn.classList.toggle("show", window.scrollY > 100);

    sectionActive();

}
