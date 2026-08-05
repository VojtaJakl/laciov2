/* Lacio Barbershop — interactions */
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  document.querySelector('#year').textContent = new Date().getFullYear();
  const menu = document.querySelector('.menu-button'), links = document.querySelector('.nav-links');
  menu.addEventListener('click', () => { const open = links.classList.toggle('open'); menu.setAttribute('aria-expanded', open); });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { links.classList.remove('open'); menu.setAttribute('aria-expanded', false); }));
  const observer = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); observer.unobserve(e.target); }}), {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  const status = document.querySelector('#open-status');
  const now = new Date(), day = now.getDay(), minutes = now.getHours()*60 + now.getMinutes();
  status.textContent = (day >= 1 && day <= 5 && minutes >= 540 && minutes < 1140) ? '● Právě máme otevřeno' : '○ Momentálně zavřeno';
  status.style.color = status.textContent.includes('otevřeno') ? '#087c58' : '#6b8189';
  const lightbox = document.querySelector('#lightbox'), lightImg = lightbox.querySelector('img');
  document.querySelectorAll('[data-image]').forEach(item => item.addEventListener('click', () => { lightImg.src = item.dataset.image; lightbox.showModal(); }));
  document.querySelector('[data-close-lightbox]').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', e => { if(e.target === lightbox) lightbox.close(); });
  const modal = document.querySelector('#guide-modal'), quiz = document.querySelector('#quiz');
  const steps = [{q:'Jaký styl chceš?',answers:['Čistý a upravený','Street / výrazný fade','Klasiku bez kompromisů']},{q:'Co je pro tebe priorita?',answers:['Rychle a precizně','Střih i vousy','Kompletní péče']},{q:'Jak často chodíš?',answers:['Pravidelně','Když je potřeba','Chci si dopřát'] }]; let choices=[];
  function renderQuiz(){ let n=choices.length; if(n===3){let combo=choices[1]===1?'Pánské combo':choices[1]===2?'Lacio Full Service':'Klasický střih'; quiz.innerHTML=`<div class="quiz-content"><p class="section-label">TVŮJ TIP</p><h3>${combo}</h3><p>Podle tvých odpovědí by ti nejlépe seděla tato služba. Barber s tebou na místě doladí každý detail.</p><a class="button" href="index.php">Rezervovat termín <i data-lucide="arrow-right"></i></a></div>`; lucide.createIcons(); return;} let s=steps[n]; quiz.innerHTML=`<div class="quiz-content"><p class="section-label">RYCHLÝ TIP / 0${n+1}</p><h3>${s.q}</h3><div class="quiz-options">${s.answers.map((a,i)=>`<button data-choice="${i}">${a} <span>→</span></button>`).join('')}</div><p class="quiz-step">Krok ${n+1} ze 3</p></div>`; quiz.querySelectorAll('[data-choice]').forEach(b=>b.addEventListener('click',()=>{choices.push(+b.dataset.choice);renderQuiz();})); }
  document.querySelector('[data-open-guide]').addEventListener('click',()=>{choices=[];renderQuiz();modal.showModal();});
  document.querySelector('[data-close-guide]').addEventListener('click',()=>modal.close()); modal.addEventListener('click',e=>{if(e.target===modal)modal.close();});
});
