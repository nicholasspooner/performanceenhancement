
document.querySelectorAll('.logo-card img').forEach(function(img){img.addEventListener('error',function(){img.closest('.logo-card').classList.add('logo-missing');});});
const heroVideo = document.getElementById('heroVideo');
if(heroVideo){
heroVideo.playbackRate = 0.65;
const sessionVideo = document.querySelector('.session-types-video');

function prepareVideo(video) {
  if (!video.dataset.src) return;
  video.preload = 'auto';
  video.src = video.dataset.src;
  delete video.dataset.src;
}

const nearby = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (!entry.isIntersecting) return;
    prepareVideo(entry.target);
    nearby.unobserve(entry.target);
  });
}, {rootMargin: '500px 0px'});
nearby.observe(sessionVideo);

const playback = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    const video = entry.target;
    if (!entry.isIntersecting) {
      video.pause();
      return;
    }
    prepareVideo(video);
    // Browsers may restrict muted playback in power-saving modes.
    video.play().catch(function() {});
  });
});
playback.observe(heroVideo);
playback.observe(sessionVideo);
}
var mobile=document.getElementById('mobileNav');
var menuBtn=document.getElementById('menuBtn');
var reveals=[].slice.call(document.querySelectorAll('.reveal'));
function checkReveal(){reveals.forEach(function(el){var r=el.getBoundingClientRect();if(r.top<window.innerHeight*.92){el.classList.add('visible');}});}
if(menuBtn&&mobile){menuBtn.addEventListener('click',function(){menuBtn.setAttribute('aria-expanded',String(mobile.classList.toggle('open')));menuBtn.textContent=mobile.classList.contains('open')?'×':'☰';});}
var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('visible');}});},{threshold:.16});
reveals.forEach(function(el){observer.observe(el);});
checkReveal();
const enquiry = document.getElementById('enquiryForm');
if(enquiry){
const feedback = document.getElementById('enquiryStatus');
const directEmail = enquiry.querySelector('.enquiry-email-link');
const emailSubject = directEmail.href;
function updateEmailLink() {
  const lines = ['name', 'email', 'role', 'need'].map(id => {
    const input = document.getElementById(id);
    return input.value.trim() ? input.labels[0].textContent.replace(' (optional)', '') + ': ' + input.value.trim() : '';
  }).filter(Boolean);
  directEmail.href = emailSubject + (lines.length ? '&body=' + encodeURIComponent(lines.join('\r\n')) : '');
}
directEmail.addEventListener('click', updateEmailLink);
const sendButton = enquiry.querySelector('button[type="submit"]');
enquiry.addEventListener('input', () => { feedback.textContent = ''; });
enquiry.addEventListener('submit', async event => {
  event.preventDefault();
  if (sendButton.disabled) return;
  const body = new FormData(enquiry);
  const fields = enquiry.querySelectorAll('input:not([type="hidden"])');
  fields.forEach(field => { field.readOnly = true; });
  sendButton.disabled = true;
  sendButton.textContent = 'Sending…';
  feedback.textContent = 'Sending your enquiry…';
  const controller = new AbortController();
  const pending = setTimeout(() => {
    feedback.textContent = 'Still waiting for confirmation. Please keep this page open and avoid sending twice.';
  }, 5000);
  const timer = setTimeout(() => controller.abort(), 30000);
  try {
    const response = await fetch(enquiry.action, {
      method: 'POST', body, headers: {Accept: 'application/json'}, signal: controller.signal
    });
    const result = await response.json();
    if (!response.ok || !result || result.error || result.errors?.length || result.ok === false) {
      feedback.textContent = 'The form couldn’t accept your enquiry. Please use the email link below to send your details directly.';
      return;
    }
    enquiry.reset();
    directEmail.href = emailSubject;
    feedback.textContent = 'Thank you. Your enquiry has been submitted. Nicholas will reply by email.';
  } catch {
    feedback.textContent = 'Your enquiry may have gone through, but we haven’t received confirmation. Your details are still here if you prefer to email Nicholas directly.';
  } finally {
    clearTimeout(pending);
    clearTimeout(timer);
    fields.forEach(field => { field.readOnly = false; });
    sendButton.disabled = false;
    sendButton.textContent = 'Send enquiry →';
  }
});
}
