document.addEventListener('DOMContentLoaded', () => {

    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 300);
    });


    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('theme') || 'light';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fa-solid fa-sun';
        } else {
            themeIcon.className = 'fa-solid fa-moon';
        }
    }

    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    
    const typedTextSpan = document.getElementById('typed-text');
    const titles = [
        "Software Engineering Student",
        "Web Developer",
        "Frontend Developer",
        "Aspiring Software Engineer"
    ];
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const newTitleDelay = 2000;

    function type() {
        const currentTitle = titles[titleIndex];
        
        if (isDeleting) {
            typedTextSpan.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedTextSpan.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
        }

        if (!isDeleting && charIndex === currentTitle.length) {
            isDeleting = true;
            setTimeout(type, newTitleDelay);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            setTimeout(type, 500);
        } else {
            setTimeout(type, isDeleting ? erasingSpeed : typingSpeed);
        }
    }

    if (typedTextSpan) {
        setTimeout(type, 1000);
    }

    const scrollProgress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        scrollProgress.style.width = `${progress}%`;

        if (window.scrollY > 400) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }

        
        highlightNavOnScroll();
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    
    const sections = document.querySelectorAll('section');

    function highlightNavOnScroll() {
        let scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add('active');
            } else {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove('active');
            }
        });
    }


    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                if (entry.target.classList.contains('skills-category')) {
                    animateSkillBars();
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    
    function animateSkillBars() {
        const progressLines = document.querySelectorAll('.progress-line span');
        progressLines.forEach(line => {
            const targetWidth = line.parentElement.getAttribute('data-progress');
            line.style.width = targetWidth;
        });
    }

    
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

        
            document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
            formStatus.className = 'form-status';
            formStatus.textContent = '';

            let isValid = true;
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');

            
            if (name.value.trim() === '') {
                showError('name-error', 'Full Name is required');
                isValid = false;
            }

            
            if (email.value.trim() === '') {
                showError('email-error', 'Email is required');
                isValid = false;
            } else if (!isValidEmail(email.value.trim())) {
                showError('email-error', 'Please enter a valid email address');
                isValid = false;
            }

        
            if (subject.value.trim() === '') {
                showError('subject-error', 'Subject is required');
                isValid = false;
            }
           
            if (message.value.trim() === '') {
                showError('message-error', 'Message cannot be empty');
                isValid = false;
            }

            
            if (isValid) {
                formStatus.className = 'form-status success';
                formStatus.textContent = 'Thank you! Your message has been sent successfully.';
                contactForm.reset();

                setTimeout(() => {
                    formStatus.textContent = '';
                    formStatus.className = 'form-status';
                }, 5000);
            }
        });
    }

    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
        }
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
});
// Expand/collapse projects after the first three.
document.addEventListener('DOMContentLoaded',()=>{
 const button=document.getElementById('see-more-projects');
 const extra=[...document.querySelectorAll('.extra-project')];
 if(!button)return;
 button.addEventListener('click',()=>{
  const expanded=button.getAttribute('aria-expanded')==='true';
  extra.forEach(el=>{el.hidden=expanded;if(!expanded)el.classList.add('active')});
  button.setAttribute('aria-expanded',String(!expanded));
  button.innerHTML=expanded?'See More <i class="fa-solid fa-chevron-down"></i>':'See Less <i class="fa-solid fa-chevron-up"></i>';
 });
});


// Soft violet cursor smoke trail inspired by the reference video.
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.createElement('canvas');
  canvas.id = 'cursor-smoke-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;
  let width, height, ratio, particles = [], last = null, lastEmit = 0;
  const random = (a,b) => a + Math.random()*(b-a);
  function resize() {
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = innerWidth; height = innerHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
  }
  resize(); window.addEventListener('resize', resize, {passive:true});
  function puff(x,y) {
    for(let i=0;i<2;i++) particles.push({
      x:x+random(-9,9), y:y+random(-9,9),
      vx:random(-.35,.35), vy:random(-.52,-.08),
      r:random(3,8), life:random(45,85), age:0,
      hue:0, strength:random(.12,.20)
    });
    if(particles.length>230) particles.splice(0,particles.length-230);
  }
  window.addEventListener('pointermove', e => {
    if(e.pointerType==='touch')return;
    const now=performance.now(), point={x:e.clientX,y:e.clientY};
    if(last){
      const d=Math.hypot(point.x-last.x,point.y-last.y);
      const steps=Math.min(14,Math.floor(d/13));
      for(let i=1;i<=steps;i++)puff(last.x+(point.x-last.x)*i/(steps+1),last.y+(point.y-last.y)*i/(steps+1));
    }
    if(now-lastEmit>20){puff(point.x,point.y);lastEmit=now;}
    last=point;
  },{passive:true});
  window.addEventListener('blur',()=>last=null);
  document.addEventListener('pointerout',e=>{if(!e.relatedTarget)last=null});
  function draw(){
    ctx.clearRect(0,0,width,height);
    for(let i=particles.length-1;i>=0;i--){
      const p=particles[i];p.age++;
      if(p.age>=p.life){particles.splice(i,1);continue;}
      p.x+=p.vx;p.y+=p.vy;p.r+=.11;
      const fade=Math.sin(Math.PI*p.age/p.life);
      const lightMode = document.documentElement.getAttribute("data-theme") !== "dark";
      const a=p.strength*fade*(lightMode?0.90:0.75);
      const radius=p.r*3.1;
      const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,radius);
      if(lightMode){
        // Light ash-grey smoke, visible but delicate on white backgrounds.
        g.addColorStop(0,`rgba(105,110,120,${a*.48})`);
        g.addColorStop(.27,`rgba(135,140,150,${a*.28})`);
        g.addColorStop(.68,`rgba(170,175,183,${a*.07})`);
        g.addColorStop(1,'rgba(180,185,190,0)');
      } else {
        // Pale silver smoke on dark backgrounds.
        g.addColorStop(0,`rgba(205,210,220,${a*.66})`);
        g.addColorStop(.27,`rgba(180,187,200,${a*.38})`);
        g.addColorStop(.68,`rgba(150,160,175,${a*.09})`);
        g.addColorStop(1,'rgba(150,160,175,0)');
      }
      ctx.fillStyle=g;ctx.fillRect(p.x-radius,p.y-radius,radius*2,radius*2);
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
