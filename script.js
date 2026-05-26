/* Main interactions: particles, carousel, loader, mouse-follow glow */
(()=>{
  const $ = s=> document.querySelector(s);
  const $$ = s=> document.querySelectorAll(s);

  // Loader
  window.addEventListener('load', ()=>{
    const l = $('#loader');
    if(l){ setTimeout(()=>{ l.style.opacity=0; l.style.pointerEvents='none'; setTimeout(()=>l.remove(),800); },700); }
  });

  // Simple particle background
  const canvas = document.getElementById('particles');
  if(canvas){
    const ctx = canvas.getContext('2d');
    let w=canvas.width=innerWidth, h=canvas.height=innerHeight;
    const particles=[]; const count=Math.round((w*h)/70000);
    for(let i=0;i<count;i++)particles.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.6+0.2,vx:(Math.random()-0.5)/2,vy:(Math.random()-0.5)/2});
    function tick(){ctx.clearRect(0,0,w,h); for(let p of particles){p.x+=p.vx;p.y+=p.vy; if(p.x<0)p.x=w; if(p.x> w)p.x=0; if(p.y<0)p.y=h; if(p.y>h)p.y=0; ctx.beginPath(); ctx.fillStyle='rgba(124,92,255,0.08)'; ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill(); } requestAnimationFrame(tick)}
    tick();
    addEventListener('resize',()=>{w=canvas.width=innerWidth;h=canvas.height=innerHeight});
  }

  // Mouse-follow gradient glow on mockup
  const mockupWrap = document.querySelector('.mockup-wrap');
  if(mockupWrap){
    mockupWrap.addEventListener('mousemove', e=>{
      const orb = mockupWrap.querySelector('.glow-orb');
      const rect = mockupWrap.getBoundingClientRect();
      const x = e.clientX - rect.left; const y = e.clientY - rect.top;
      orb.style.left = (x - orb.offsetWidth/2)+'px'; orb.style.top = (y - orb.offsetHeight/2)+'px';
      orb.style.transform = `translate3d(0,0,0) scale(${1 + (x/rect.width-0.5)/6})`;
    });
    mockupWrap.addEventListener('mouseleave', ()=>{
      const orb = mockupWrap.querySelector('.glow-orb'); if(orb){ orb.style.left=''; orb.style.top=''; orb.style.transform=''; }
    });
  }

  // Testimonial carousel
  const carousel = document.getElementById('testimonial-carousel');
  if(carousel){
    const cards = carousel.querySelectorAll('.tcard'); let idx=0;
    function show(i){cards.forEach((c,s)=>{c.classList.toggle('active', s===i)});}
    setInterval(()=>{ idx=(idx+1)%cards.length; show(idx); },4200);
  }

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const href = a.getAttribute('href'); if(href.length>1){ e.preventDefault(); const tar=document.querySelector(href); if(tar) tar.scrollIntoView({behavior:'smooth',block:'start'}); }
    });
  });

  // Floating parallax on mouse move for hero
  const hero = document.querySelector('.hero');
  if(hero){ hero.addEventListener('mousemove', e=>{
    const rx = (e.clientX - innerWidth/2)/innerWidth*20;
    const ry = (e.clientY - innerHeight/2)/innerHeight*20;
    const mock = document.querySelector('.mockup'); if(mock) mock.style.transform = `translate3d(${rx}px,${-ry/1.2}px,0) rotate(${rx/20}deg)`;
  }); }

  // Animated headline text subtle effect
  const headAnim = document.querySelector('.headline-anim');
  if(headAnim){ let t=0; setInterval(()=>{ headAnim.style.backgroundPosition = `${(t+=3)%200}px 0`; },120); }

  // Button ripple on primary CTAs
  document.querySelectorAll('.btn.primary').forEach(btn=>{
    btn.addEventListener('click', e=>{
      const r = document.createElement('span'); r.className='ripple';
      const rect = btn.getBoundingClientRect(); const size = Math.max(rect.width, rect.height);
      r.style.width = r.style.height = size+'px'; r.style.left = (e.clientX - rect.left - size/2) + 'px'; r.style.top = (e.clientY - rect.top - size/2) + 'px';
      btn.appendChild(r); setTimeout(()=> r.remove(),700);
    });
  });

  // Slightly upgraded particles: add parallax on mouse
  if(canvas){
    let mx=0,my=0; window.addEventListener('mousemove', e=>{ mx=(e.clientX-innerWidth/2)/innerWidth*40; my=(e.clientY-innerHeight/2)/innerHeight*40; });
    const _tick = ()=>{
      ctx.clearRect(0,0,w,h);
      for(let p of particles){ p.x += p.vx + mx*0.002; p.y += p.vy + my*0.002;
        if(p.x<0)p.x=w; if(p.x>w)p.x=0; if(p.y<0)p.y=h; if(p.y>h)p.y=0;
        ctx.beginPath(); ctx.fillStyle = `rgba(124,92,255,${0.06 + (p.r/3)/2})`; ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
      }
      requestAnimationFrame(_tick);
    };
    // replace previous tick with new
    // start upgraded tick
    requestAnimationFrame(_tick);
  }

  // Dropdown stagger accessible via keyboard
  document.querySelectorAll('.dropdown > a').forEach(link=>{
    link.addEventListener('focus', ()=> link.parentElement.classList.add('open'));
    link.addEventListener('blur', ()=> link.parentElement.classList.remove('open'));
  });

  // Small reveal on scroll
  const sr = new IntersectionObserver((entries)=>{ entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('inview'); }); },{threshold:.12});
  document.querySelectorAll('.card, .service-card, .tcard, .cta-panel').forEach(el=>sr.observe(el));
  
})();
