// Button click pulse effect
document.addEventListener('click', function(e){
  if(e.target.matches('.btn')){
    const el = e.target;
    el.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(.96)' }, { transform: 'scale(1)' }],
      { duration: 220, easing: 'ease-out' }
    );
  }
});

// Disable animations if user prefers reduced motion
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(prefersReduced){
  document.querySelectorAll('.gradient-canvas, .food').forEach(el => el.style.animation = 'none');
}
