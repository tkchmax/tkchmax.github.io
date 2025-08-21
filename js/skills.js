/**
 * Skills module for terminal portfolio
 * Displays a grid of technical skills with icons, styled to match other sections
 */

function handleSkillsCommand() {
  const terminal = document.getElementById("terminal");
  const before = document.getElementById("before");

  if (!terminal || !before) {
    console.error('Terminal elements not found');
    return;
  }

  // Create a container for skills that matches the experience-result style - responsive
  const skillsContainer = createResultContainer('skills-result', {
    display: 'flex',
    flexDirection: 'column',
    gap: 'clamp(1rem, 1rem + 0.5vw, 1.5rem)',
    background: 'transparent',
    padding: 'clamp(1rem, 1rem + 0.5vw, 1.5rem) clamp(0.5rem, 0.5rem + 0.5vw, 1rem)',
    width: '100%',
    // maxWidth: 'calc(100vw - 4rem)'
    maxWidth: '95vw',
  });

  // Create header section identical to Education section
  const headerDiv = document.createElement('div');
  headerDiv.className = 'section-header';

  // Build header content without innerHTML and without inline style attributes - responsive
  const headerImg = document.createElement('img');
  headerImg.src = 'assets/pc.png';
  headerImg.alt = 'Skills';
  headerImg.style.width = 'calc(1.5rem + 1vw)';
  headerImg.style.height = 'calc(1.1rem + 0.9vw)';
  headerImg.style.filter = 'drop-shadow(0 0 8px rgba(122, 224, 202, 0.3))';

  const headerTitle = document.createElement('span');
  headerTitle.textContent = 'Skills';

  headerDiv.appendChild(headerImg);
  headerDiv.appendChild(headerTitle);

  // Apply header styles via individual properties (no cssText) - responsive
  headerDiv.style.fontSize = 'clamp(1.1rem, 1rem + 0.4vw, 1.4rem)';
  headerDiv.style.color = '#7ae0ca';
  headerDiv.style.fontWeight = '700';
  headerDiv.style.marginBottom = '0.1rem';
  headerDiv.style.textAlign = 'center';
  headerDiv.style.borderBottom = '2px solid #519975';
  headerDiv.style.paddingBottom = '0.5rem';
  headerDiv.style.textShadow = '0 0 10px rgba(122, 224, 202, 0.3)';
  headerDiv.style.letterSpacing = '0.02em';
  headerDiv.style.width = '100%';
  headerDiv.style.display = 'flex';
  headerDiv.style.alignItems = 'center';
  headerDiv.style.justifyContent = 'center';
  headerDiv.style.gap = '0.5rem';

  skillsContainer.appendChild(headerDiv);

  // Create a simple grid for all skills - responsive (even smaller boxes)
  const skillsGrid = document.createElement('div');
  // Apply grid styles via individual properties (no cssText) - responsive
  skillsGrid.style.display = 'grid';
  skillsGrid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(calc(4.5rem + 1.5vw), 1fr))';
  skillsGrid.style.gap = 'clamp(0.6rem, 0.6rem + 0.5vw, 1.2rem)';
  skillsGrid.style.padding = 'clamp(0.8rem, 0.8rem + 0.5vw, 1.2rem)';
  skillsGrid.style.backgroundColor = 'rgba(8, 29, 45, 0.6)';
  skillsGrid.style.borderRadius = '10px';
  skillsGrid.style.borderLeft = '3px solid #7ae0ca';
  skillsGrid.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.2)';
  skillsGrid.style.width = '100%';
  skillsGrid.style.boxSizing = 'border-box';
  
  // Define all skills
  const skills = [
    { name: 'Python', iconClass: 'fab fa-python' },
    { name: 'C++', iconClass: 'fas fa-code' },
    { name: 'PyTorch', iconClass: 'fas fa-fire' },
    { name: 'Git', iconClass: 'fab fa-git-alt' },
    { name: 'Docker', iconClass: 'fab fa-docker' },
    { name: 'AWS', iconClass: 'fab fa-aws' },
    { name: 'TensorFlow', iconClass: 'fas fa-brain' },
    { name: 'LangChain', iconClass: 'fas fa-link' },
    { name: 'Pandas', iconClass: 'fas fa-table' },
    { name: 'NumPy', iconClass: 'fas fa-calculator' },
    { name: 'NLP', iconClass: 'fas fa-language' },
    { name: 'SQL', iconClass: 'fas fa-database' },
    { name: 'R', iconClass: 'fas fa-chart-bar' },
    { name: 'LLMs', iconClass: 'fas fa-robot' },
    { name: 'HTML5', iconClass: 'fab fa-html5' },
    { name: 'CSS3', iconClass: 'fab fa-css3-alt' },
    { name: 'JavaScript', iconClass: 'fab fa-js-square' },
  ];

  // Create skill items with animations
  skills.forEach((skill, index) => {
    const skillBlock = document.createElement('div');
    skillBlock.className = 'skill-block';

    // Apply block styles via individual properties - responsive (even smaller boxes)
    skillBlock.style.display = 'flex';
    skillBlock.style.flexDirection = 'column';
    skillBlock.style.alignItems = 'center';
    skillBlock.style.justifyContent = 'center';
    skillBlock.style.padding = 'clamp(0.5rem, 0.4rem + 0.3vw, 0.8rem)';
    skillBlock.style.transition = 'all 0.3s ease';
    skillBlock.style.animation = `fadeIn 0.3s ease-out forwards ${index * 0.03}s`;
    skillBlock.style.opacity = '0';
    skillBlock.style.background = 'rgba(8, 29, 45, 0.4)';
    skillBlock.style.borderRadius = '8px';
    skillBlock.style.minHeight = 'calc(4.5rem + 1.5vh)';
    skillBlock.style.aspectRatio = '1 / 1';

    // Build icon wrapper and icon element - responsive (even smaller icons)
    const iconWrap = document.createElement('div');
    iconWrap.style.fontSize = 'clamp(1.5rem, 1.2rem + 0.7vw, 2.2rem)';
    iconWrap.style.color = '#7ae0ca';
    iconWrap.style.marginBottom = 'clamp(0.3rem, 0.2rem + 0.2vw, 0.5rem)';

    const iconEl = document.createElement('i');
    iconEl.className = skill.iconClass;
    iconWrap.appendChild(iconEl);

    // Build name element - responsive (even smaller text)
    const nameEl = document.createElement('div');
    nameEl.textContent = skill.name;
    nameEl.style.fontSize = 'clamp(0.7rem, 0.6rem + 0.2vw, 0.85rem)';
    nameEl.style.color = '#e0e0e0';
    nameEl.style.textAlign = 'center';
    nameEl.style.fontWeight = '500';
    nameEl.style.lineHeight = '1.1';

    // Append parts
    skillBlock.appendChild(iconWrap);
    skillBlock.appendChild(nameEl);

    // Add hover effects
    skillBlock.addEventListener('mouseenter', () => {
      skillBlock.style.transform = 'translateY(-5px)';
      skillBlock.style.boxShadow = '0 8px 16px rgba(122, 224, 202, 0.2)';
      skillBlock.style.background = 'rgba(122, 224, 202, 0.1)';
    });
    
    skillBlock.addEventListener('mouseleave', () => {
      skillBlock.style.transform = 'translateY(0)';
      skillBlock.style.boxShadow = 'none';
      skillBlock.style.background = 'rgba(8, 29, 45, 0.4)';
    });

    skillsGrid.appendChild(skillBlock);
  });

  skillsContainer.appendChild(skillsGrid);

  // Insert the skills container before the input line
  terminal.insertBefore(skillsContainer, before);
  
}

// Helper function that mimics the createResultContainer from main.js
// This ensures the style is consistent even if that function isn't available
function createResultContainer(className, styles = {}) {
  const container = document.createElement('div');
  container.className = className;
  
  // Enhanced default styles that match the terminal theme
  const defaultStyles = {
    background: 'linear-gradient(145deg, rgba(8, 29, 45, 0.95), rgba(16, 35, 52, 0.98))',
    border: '1px solid rgba(122, 224, 202, 0.3)',
    borderRadius: '12px',
    boxShadow: `
      0 8px 32px rgba(0, 0, 0, 0.4),
      0 2px 8px rgba(122, 224, 202, 0.1),
      inset 0 1px 0 rgba(122, 224, 202, 0.1)
    `,
    margin: '2rem 0',
    color: '#f8f8f8',
    position: 'relative',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.3s ease'
  };
  
  // Apply styles
  Object.assign(container.style, defaultStyles, styles);
  
  return container;
}

// Make the function globally accessible
window.handleSkillsCommand = handleSkillsCommand;
