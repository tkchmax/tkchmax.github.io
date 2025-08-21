/**
 * Rocket launch functionality for the portfolio terminal
 * Contains all rocket animation and collision effects
 */

/**
 * Creates impact particles effect when rocket hits oneko
 * @param {number} x - X coordinate for impact origin
 * @param {number} y - Y coordinate for impact origin
 */
function createImpactBurst(x, y) {
  const burstCount = 25;
  
  for (let i = 0; i < burstCount; i++) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.width = '6px';
    particle.style.height = '6px';
    particle.style.background = `hsl(${Math.random() * 60 + 10}, 100%, ${60 + Math.random() * 30}%)`;
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '9999';
    particle.style.boxShadow = '0 0 8px currentColor, 0 0 12px rgba(255, 255, 255, 0.6)';
    
    document.body.appendChild(particle);
    
    // Random direction and distance for burst particles
    const angle = (Math.PI * 2 * i) / burstCount + (Math.random() - 0.5) * 0.8;
    const distance = 80 + Math.random() * 150;
    const endX = Math.cos(angle) * distance;
    const endY = Math.sin(angle) * distance;
    
    // Animate burst particle
    const particleAnimation = particle.animate([
      {
        transform: 'translate(0, 0) scale(1)',
        opacity: 1
      },
      {
        transform: `translate(${endX * 0.3}px, ${endY * 0.3}px) scale(1.5)`,
        opacity: 0.8,
        offset: 0.2
      },
      {
        transform: `translate(${endX}px, ${endY}px) scale(0)`,
        opacity: 0
      }
    ], {
      duration: 1200 + Math.random() * 600,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    // Clean up particle
    particleAnimation.addEventListener('finish', () => {
      if (document.body.contains(particle)) {
        document.body.removeChild(particle);
      }
    });
  }
}

/**
 * Creates launch particles effect for rocket animation
 * @param {number} x - X coordinate for particle origin
 * @param {number} y - Y coordinate for particle origin
 */
function createLaunchParticles(x, y) {
  const particleCount = 15;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.width = '4px';
    particle.style.height = '4px';
    particle.style.background = `hsl(${Math.random() * 60 + 10}, 100%, 60%)`;
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '9998';
    particle.style.boxShadow = '0 0 6px currentColor';
    
    document.body.appendChild(particle);
    
    // Random direction and distance for particles
    const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
    const distance = 50 + Math.random() * 100;
    const endX = Math.cos(angle) * distance;
    const endY = Math.sin(angle) * distance + Math.random() * 50;
    
    // Animate particle
    const particleAnimation = particle.animate([
      {
        transform: 'translate(0, 0) scale(1)',
        opacity: 1
      },
      {
        transform: `translate(${endX}px, ${endY}px) scale(0)`,
        opacity: 0
      }
    ], {
      duration: 800 + Math.random() * 400,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    // Clean up particle
    particleAnimation.addEventListener('finish', () => {
      if (document.body.contains(particle)) {
        document.body.removeChild(particle);
      }
    });
  }
}

/**
 * Sets up the rocket launch functionality for a given rocket element
 * @param {HTMLElement} rocketElement - The rocket image element to attach the click handler to
 */
function setupRocketLaunch(rocketElement) {
  if (!rocketElement) return;
  
  // Preload the meow audio
  const meowAudio = new Audio('assets/cat-meow.wav');
  meowAudio.volume = 0.3;
  meowAudio.preload = 'auto';
  
  rocketElement.addEventListener('click', function() {
    // Prevent multiple animations
    if (this.style.animation) return;
    
    // Check if oneko is sleeping and positioned above projects-main-container
    const onekoElement = document.getElementById('oneko');
    const projectsMainContainer = document.querySelector('.projects-main-container');
    
    if (!onekoElement || !projectsMainContainer) {
      console.log('Rocket launch cancelled: oneko or projects-main-container not found');
      return;
    }
    
    // Check if oneko is visible and sleeping
    const onekoRect = onekoElement.getBoundingClientRect();
    const projectsRect = projectsMainContainer.getBoundingClientRect();
    
    const isOnekoVisible = window.getComputedStyle(onekoElement).display !== 'none' && 
                         window.getComputedStyle(onekoElement).visibility !== 'hidden';
    
    // Check if oneko is sleeping (using the global forceSleep state)
    const isOnekoSleeping = window.onekoForceSleep && window.onekoForceSleep();
    
    // Check if oneko is positioned above the projects-main-container
    const isOnekoAboveProjects = onekoRect.bottom <= projectsRect.top;
    
    if (!isOnekoVisible || !isOnekoSleeping || !isOnekoAboveProjects) {
      console.log('Rocket launch cancelled: oneko is not visible, not sleeping, or not above projects container');
      // Add a visual feedback that the launch was cancelled
      this.style.transform = 'scale(0.9)';
      this.style.opacity = '0.7';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
        this.style.opacity = '1';
      }, 200);
      return;
    }
    
    // Hide the original rocket during launch
    const originalRocket = this;
    originalRocket.style.opacity = '0';
    originalRocket.style.transform = 'scale(0.8)';
    originalRocket.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    
    // Create a clone for the animation
    const rocketClone = this.cloneNode(true);
    rocketClone.id = 'rocket-animation';
    rocketClone.style.position = 'fixed';
    rocketClone.style.zIndex = '9999';
    rocketClone.style.opacity = '1';
    rocketClone.style.transform = 'scale(1)';
    
    // Get the starting position relative to viewport
    const rect = this.getBoundingClientRect();
    rocketClone.style.left = rect.left + 'px';
    rocketClone.style.top = rect.top + 'px';
    rocketClone.style.width = '3rem';
    rocketClone.style.height = '3rem';
    rocketClone.style.pointerEvents = 'none';
    
    // Calculate target position (oneko sleeping position)
    let targetX = 0;
    let targetY = -400; // default fallback
    
    // Try to find oneko element first for most accurate targeting
    const onekoEl = document.getElementById('oneko');
    if (onekoEl && window.getComputedStyle(onekoEl).display !== 'none') {
      const onekoRect = onekoEl.getBoundingClientRect();
      const rocketRect = rect;
      // Calculate relative position from rocket to oneko center
      targetX = onekoRect.left + onekoRect.width / 2 - rocketRect.left;
      targetY = onekoRect.top + onekoRect.height / 2 - rocketRect.top;
    } else {
      // Fallback to profile info positioning if oneko not found
      const profileInfo = document.getElementById('profile-info');
      if (profileInfo && window.getComputedStyle(profileInfo).display !== 'none') {
        const nameEl = profileInfo.querySelector('.name span');
        if (nameEl) {
          const nameRect = nameEl.getBoundingClientRect();
          const rocketRect = rect;
          // Calculate relative position from rocket to name position
          targetX = nameRect.right - rocketRect.left - 16;
          targetY = nameRect.top - rocketRect.top + nameRect.height / 2 + 10;
        } else {
          // fallback to profile info edge
          const profileRect = profileInfo.getBoundingClientRect();
          targetX = profileRect.right - rect.left;
          targetY = profileRect.top - rect.top + profileRect.height / 2;
        }
      }
    }
    
    // Add rocket trail effect
    rocketClone.style.filter = 'drop-shadow(0 0 10px rgba(255, 140, 0, 0.8)) drop-shadow(0 0 20px rgba(255, 69, 0, 0.6))';
    
    document.body.appendChild(rocketClone);
    
    // Calculate ricochet trajectory
    const ricochetX = targetX + (window.innerWidth - targetX) * 0.2;
    const ricochetY = targetY - 300;
    
    // Calculate the angle from rocket to target
    const angleToTarget = Math.atan2(targetY, targetX) * (180 / Math.PI) + 45; // Add 45deg since image is pre-rotated
    
    // Calculate ricochet angle (angle from target to ricochet point)
    const ricochetAngle = Math.atan2(ricochetY - targetY, ricochetX - targetX) * (180 / Math.PI) + 45;
    
    // Define the targeted launch animation to oneko position with ricochet
    const spiralAnimation = rocketClone.animate([
      // Phase 1: Start with slight wobble and gradually align to target (60% of animation)
      {
        transform: 'translate(0, 0) scale(1) rotate(0deg)',
        opacity: 1,
        filter: 'drop-shadow(0 0 10px rgba(255, 140, 0, 0.8)) drop-shadow(0 0 20px rgba(255, 69, 0, 0.6))',
        offset: 0
      },
      {
        transform: `translate(${targetX * 0.05 + 2}px, ${targetY * 0.05}px) scale(1) rotate(${angleToTarget * 0.2}deg)`,
        opacity: 0.98,
        filter: 'drop-shadow(0 0 12px rgba(255, 140, 0, 0.85)) drop-shadow(0 0 22px rgba(255, 69, 0, 0.65))',
        offset: 0.05
      },
      {
        transform: `translate(${targetX * 0.2 - 3}px, ${targetY * 0.2}px) scale(1) rotate(${angleToTarget * 0.5 + 3}deg)`,
        opacity: 0.95,
        filter: 'drop-shadow(0 0 15px rgba(255, 140, 0, 0.9)) drop-shadow(0 0 25px rgba(255, 69, 0, 0.7))',
        offset: 0.1
      },
      {
        transform: `translate(${targetX * 0.4 + 4}px, ${targetY * 0.4}px) scale(1) rotate(${angleToTarget * 0.8 - 2}deg)`,
        opacity: 0.9,
        filter: 'drop-shadow(0 0 20px rgba(255, 140, 0, 1)) drop-shadow(0 0 30px rgba(255, 69, 0, 0.8))',
        offset: 0.2
      },
      {
        transform: `translate(${targetX * 0.6 - 2}px, ${targetY * 0.6}px) scale(1) rotate(${angleToTarget * 0.9 + 2}deg)`,
        opacity: 0.85,
        filter: 'drop-shadow(0 0 25px rgba(255, 140, 0, 1)) drop-shadow(0 0 35px rgba(255, 69, 0, 0.9))',
        offset: 0.3
      },
      {
        transform: `translate(${targetX * 0.8 + 3}px, ${targetY * 0.8}px) scale(1) rotate(${angleToTarget}deg)`,
        opacity: 0.8,
        filter: 'drop-shadow(0 0 30px rgba(255, 140, 0, 1)) drop-shadow(0 0 40px rgba(255, 69, 0, 1))',
        offset: 0.4
      },
      // Phase 2: Hit the cat (impact moment - 10% of animation)
      {
        transform: `translate(${targetX}px, ${targetY}px) scale(1.2) rotate(${angleToTarget}deg)`,
        opacity: 1,
        filter: 'drop-shadow(0 0 40px rgba(255, 140, 0, 1)) drop-shadow(0 0 60px rgba(255, 69, 0, 1)) drop-shadow(0 0 20px rgba(255, 255, 255, 0.8))',
        offset: 0.6
      },
      {
        transform: `translate(${targetX}px, ${targetY}px) scale(1.1) rotate(${ricochetAngle * 0.3}deg)`,
        opacity: 0.95,
        filter: 'drop-shadow(0 0 50px rgba(255, 140, 0, 1)) drop-shadow(0 0 70px rgba(255, 69, 0, 1)) drop-shadow(0 0 30px rgba(255, 255, 255, 0.6))',
        offset: 0.65
      },
      // Phase 3: Ricochet away with rotation toward ricochet direction (30% of animation)
      {
        transform: `translate(${targetX + (ricochetX - targetX) * 0.15 - 4}px, ${targetY + (ricochetY - targetY) * 0.25}px) scale(1) rotate(${ricochetAngle * 0.6}deg)`,
        opacity: 0.8,
        filter: 'drop-shadow(0 0 35px rgba(255, 140, 0, 1)) drop-shadow(0 0 55px rgba(255, 69, 0, 1))',
        offset: 0.75
      },
      {
        transform: `translate(${targetX + (ricochetX - targetX) * 0.4 + 5}px, ${targetY + (ricochetY - targetY) * 0.5}px) scale(0.9) rotate(${ricochetAngle * 0.8}deg)`,
        opacity: 0.6,
        filter: 'drop-shadow(0 0 25px rgba(255, 140, 0, 1)) drop-shadow(0 0 45px rgba(255, 69, 0, 1))',
        offset: 0.85
      },
      {
        transform: `translate(${targetX + (ricochetX - targetX) * 0.7 - 3}px, ${targetY + (ricochetY - targetY) * 0.75}px) scale(0.7) rotate(${ricochetAngle}deg)`,
        opacity: 0.3,
        filter: 'drop-shadow(0 0 15px rgba(255, 140, 0, 1)) drop-shadow(0 0 25px rgba(255, 69, 0, 1))',
        offset: 0.95
      },
      {
        transform: `translate(${ricochetX}px, ${ricochetY}px) scale(0.5) rotate(${ricochetAngle}deg)`,
        opacity: 0,
        filter: 'drop-shadow(0 0 5px rgba(255, 140, 0, 1)) drop-shadow(0 0 15px rgba(255, 69, 0, 1))',
        offset: 1
      }
    ], {
      duration: 2000, // Faster animation - reduced from 3000ms to 2000ms
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      fill: 'forwards'
    });
    
    // Function to create collision effects
    function createCollisionEffects() {
      // Calculate impact position at the center of oneko's sleeping position
      let impactX = rect.left + targetX;
      let impactY = rect.top + targetY;
      
      // Adjust to center of oneko if we have the oneko element
      const onekoEl = document.getElementById('oneko');
      if (onekoEl && window.getComputedStyle(onekoEl).display !== 'none') {
        const onekoRect = onekoEl.getBoundingClientRect();
        // Position impact at oneko's center
        impactX = onekoRect.left + onekoRect.width / 2 - 8;
        impactY = onekoRect.top + onekoRect.height / 2 - 8;
      }
      
      // Main impact burst with meow sound
      try {
        meowAudio.currentTime = 0; // Reset to beginning
        meowAudio.play().catch(e => {
          console.log('Could not play meow sound:', e);
        });
      } catch (e) {
        console.log('Audio not supported or file not found:', e);
      }
      
      createImpactBurst(impactX, impactY);
      
      // Wake up the cat after collision
      setTimeout(() => {
        if (window.onekoForceSleep && window.onekoForceSleep()) {
          // Find the oneko element and simulate a click to wake it up
          const onekoEl = document.getElementById('oneko');
          if (onekoEl) {
            onekoEl.click();
          }
        }
      }, 100); // Small delay to let the impact effects show first
      
      // Add screen shake effect
      document.body.animate([
        { transform: 'translate(0, 0)' },
        { transform: 'translate(-3px, 2px)' },
        { transform: 'translate(3px, -2px)' },
        { transform: 'translate(-2px, -1px)' },
        { transform: 'translate(2px, 1px)' },
        { transform: 'translate(0, 0)' }
      ], {
        duration: 400,
        easing: 'ease-out'
      });
      
      // Add collision flash effect
      const flash = document.createElement('div');
      flash.style.position = 'fixed';
      flash.style.left = (impactX - 50) + 'px';
      flash.style.top = (impactY - 50) + 'px';
      flash.style.width = '100px';
      flash.style.height = '100px';
      flash.style.background = 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,140,0,0.6) 30%, transparent 70%)';
      flash.style.borderRadius = '50%';
      flash.style.pointerEvents = 'none';
      flash.style.zIndex = '10000';
      document.body.appendChild(flash);
      
      // Animate the flash
      const flashAnimation = flash.animate([
        { transform: 'scale(0)', opacity: 1 },
        { transform: 'scale(1)', opacity: 0.8, offset: 0.1 },
        { transform: 'scale(2)', opacity: 0 }
      ], {
        duration: 600,
        easing: 'ease-out'
      });
      
      flashAnimation.addEventListener('finish', () => {
        if (document.body.contains(flash)) {
          document.body.removeChild(flash);
        }
      });
      
      // Add impact rings
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          const ring = document.createElement('div');
          ring.style.position = 'fixed';
          ring.style.left = (impactX - 20) + 'px';
          ring.style.top = (impactY - 20) + 'px';
          ring.style.width = '40px';
          ring.style.height = '40px';
          ring.style.border = '3px solid rgba(255, 140, 0, 0.8)';
          ring.style.borderRadius = '50%';
          ring.style.pointerEvents = 'none';
          ring.style.zIndex = '9999';
          document.body.appendChild(ring);
          
          const ringAnimation = ring.animate([
            { transform: 'scale(0)', opacity: 0.8 },
            { transform: 'scale(3)', opacity: 0 }
          ], {
            duration: 800,
            easing: 'ease-out'
          });
          
          ringAnimation.addEventListener('finish', () => {
            if (document.body.contains(ring)) {
              document.body.removeChild(ring);
            }
          });
        }, i * 100);
      }
    }
    
    // Monitor rocket position and trigger effects when it reaches the target
    let effectsTriggered = false;
    const checkPosition = setInterval(() => {
      if (effectsTriggered) return;
      
      const currentRect = rocketClone.getBoundingClientRect();
      const currentX = currentRect.left - rect.left;
      const currentY = currentRect.top - rect.top;
      
      // Check if rocket has reached approximately the target position (within 30px tolerance)
      const distanceToTarget = Math.sqrt(Math.pow(currentX - targetX, 2) + Math.pow(currentY - targetY, 2));
      
      if (distanceToTarget <= 30) {
        effectsTriggered = true;
        clearInterval(checkPosition);
        createCollisionEffects();
      }
    }, 16); // Check every frame (~60fps)
    
    // Fallback: trigger effects at 60% if position detection fails
    setTimeout(() => {
      if (!effectsTriggered) {
        effectsTriggered = true;
        clearInterval(checkPosition);
        createCollisionEffects();
      }
    }, 2000 * 0.6); // Updated to match new 2000ms duration
    
    // Add launch shake effect with brief delay
    setTimeout(() => {
      originalRocket.animate([
        { transform: 'scale(0.8) translateX(0)' },
        { transform: 'scale(0.8) translateX(-3px)' },
        { transform: 'scale(0.8) translateX(3px)' },
        { transform: 'scale(0.8) translateX(-2px)' },
        { transform: 'scale(0.8) translateX(2px)' },
        { transform: 'scale(0.8) translateX(0)' }
      ], {
        duration: 300,
        iterations: 1
      });
    }, 100);
    
    // Clean up and restore original rocket
    spiralAnimation.addEventListener('finish', () => {
      document.body.removeChild(rocketClone);
      // Restore the original rocket after animation
      setTimeout(() => {
        originalRocket.style.opacity = '1';
        originalRocket.style.transform = 'scale(1)';
      }, 500);
    });
    
    // Add some particle effects
    createLaunchParticles(rect.left + rect.width/2, rect.top + rect.height/2);
  });
}

// Export functions for use in other modules
window.setupRocketLaunch = setupRocketLaunch;
window.createImpactBurst = createImpactBurst;
window.createLaunchParticles = createLaunchParticles;