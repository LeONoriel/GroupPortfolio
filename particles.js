const particleCount = 50;
const particlesContainer = document.querySelector('.particles');

for(let i=0; i<particleCount; i++){
  const particle = document.createElement('div');
  particle.classList.add('particle');

  const size = Math.random() * 8 + 3; // 3px - 11px
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  particle.style.left = `${Math.random() * 100}%`;
  particle.style.animationDuration = `${Math.random() * 10 + 5}s`;
  particle.style.animationDelay = `${Math.random() * 5}s`;

  particlesContainer.appendChild(particle);
}

