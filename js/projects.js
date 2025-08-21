/**
 * Projects module - handles the projects command functionality
 */

/**
 * Creates a standard styled image element for project media
 * @param {string} src - Image source URL
 * @param {string} alt - Alt text for the image
 * @param {string} size - Size percentage (default '90%')
 * @returns {HTMLElement} The styled image element
 */
function createStyledImage(src, alt, size = '95%', objectFit = 'fill') {
  const img = document.createElement('img');
  img.src = src;
  img.alt = alt;
  img.style.width = size;
  img.style.height = size;
  img.style.objectFit = objectFit;
  img.style.borderRadius = '6px';
  img.style.boxShadow = '0 2px 8px #0005';
  img.style.willChange = 'transform';
  img.style.background = 'transparent';
  img.style.display = 'block';
  img.style.margin = 'auto';
  img.style.position = 'absolute';
  img.style.top = '50%';
  img.style.left = '50%';
  img.style.transform = 'translate(-50%, -50%)';
  return img;
}

/**
 * Creates a media box for projects
 * @returns {HTMLElement} The styled media box
 */
function createMediaBox() {
  const mediaBox = document.createElement('div');
  mediaBox.className = 'project-media-box';
  mediaBox.style.width = 'calc(8vw + 6vh)';
  mediaBox.style.height = 'calc(8vw + 6vh)';
  mediaBox.style.minHeight = '150px';
  mediaBox.style.minWidth = '150px';
  mediaBox.style.aspectRatio = '1 / 1';
  mediaBox.style.background = 'rgba(60,60,60,0.18)';
  mediaBox.style.border = '1.5px dashed #7ae0ca';
  mediaBox.style.borderRadius = '8px';
  mediaBox.style.marginBottom = '1rem';
  mediaBox.style.display = 'flex';
  mediaBox.style.alignItems = 'center';
  mediaBox.style.justifyContent = 'center';
  mediaBox.style.color = '#7ae0ca';
  mediaBox.style.fontSize = '1.05rem';
  mediaBox.style.transition = 'all 0.3s ease';
  return mediaBox;
}

/**
 * Creates a flipping media box that alternates between an image and a video.
 * @param {HTMLElement} container - The element to append the flipping box to.
 * @param {Object} opts - Options for the flipping box.
 *   opts.frontSrc: string (image src for front)
 *   opts.frontAlt: string (alt text for front image)
 *   opts.backSrc: string (video src for back)
 *   opts.backAlt: string (alt text for back video)
 *   opts.width: number (px)
 *   opts.height: number (px)
 *   opts.flipInterval: number (ms)
 */
function createFlippingMediaBox(container, opts) {
  const flipContainer = document.createElement('div');
  flipContainer.className = 'flip-container';
  flipContainer.style.width = 'calc(8vw + 6vh)';
  flipContainer.style.height = 'calc(8vw + 6vh)';
  flipContainer.style.minHeight = '150px';
  flipContainer.style.minWidth = '150px';
  flipContainer.style.position = 'relative';
  flipContainer.style.transformStyle = 'preserve-3d';
  flipContainer.style.transition = 'transform 0.7s cubic-bezier(.4,2,.6,1)';
  flipContainer.style.perspective = '800px';

  // Front (image)
  const front = document.createElement('div');
  front.className = 'flip-front';
  front.style.position = 'absolute';
  front.style.width = '100%';
  front.style.height = '100%';
  front.style.backfaceVisibility = 'hidden';
  const img = document.createElement('img');
  img.src = opts.frontSrc;
  img.alt = opts.frontAlt || '';
  img.style.display = 'block';
  img.style.width = '90%';
  img.style.height = '90%';
  img.style.objectFit = 'fill';
  img.style.borderRadius = '6px';
  img.style.boxShadow = '0 2px 8px #0005';
  img.style.willChange = 'transform';
  img.style.position = 'absolute';
  img.style.top = '50%';
  img.style.left = '50%';
  img.style.transform = 'translate(-50%, -50%)';
  front.appendChild(img);

  // Back (image/gif)
  const back = document.createElement('div');
  back.className = 'flip-back';
  back.style.position = 'absolute';
  back.style.width = '100%';
  back.style.height = '100%';
  back.style.transform = 'rotateY(180deg)';
  back.style.backfaceVisibility = 'hidden';
  const backImg = document.createElement('img');
  backImg.src = opts.backSrc;
  backImg.alt = opts.backAlt || '';
  backImg.style.display = 'block';
  backImg.style.width = '90%';
  backImg.style.height = '90%';
  backImg.style.objectFit = 'fill';
  backImg.style.borderRadius = '6px';
  backImg.style.boxShadow = '0 2px 8px #0005';
  backImg.style.willChange = 'transform';
  backImg.style.position = 'absolute';
  backImg.style.top = '50%';
  backImg.style.left = '50%';
  backImg.style.transform = 'translate(-50%, -50%)';
  back.appendChild(backImg);

  flipContainer.appendChild(front);
  flipContainer.appendChild(back);
  container.appendChild(flipContainer);

  // Flip every opts.flipInterval ms
  setTimeout(() => {
    let flipped = false;
    setInterval(() => {
      flipped = !flipped;
      flipContainer.style.transform = flipped ? 'rotateY(180deg)' : 'rotateY(0deg)';
    }, opts.flipInterval || 4000);
  }, 500);
}

/**
 * Populates a media box with project-specific content
 * @param {HTMLElement} mediaBox - The media box to populate
 * @param {Object} project - Project data
 */
function populateMediaBox(mediaBox, project) {
  if (project.title === "Chess Engine") {
    createFlippingMediaBox(mediaBox, {
      frontSrc: 'assets/board.gif',
      frontAlt: 'Project preview',
      backSrc: 'assets/ChessEngineUCI.gif',
      backAlt: 'Project video',
      width: 200,
      height: 200,
      flipInterval: 6000
    });
  } else if (project.title === 'Text To Sign Language') {
    createFlippingMediaBox(mediaBox, {
      frontSrc: 'assets/SLP_demo.gif',
      frontAlt: 'Sign Language Demo',
      backSrc: 'assets/ProgressiveTransformer.png',
      backAlt: 'Progressive Transformer Architecture',
      width: 200,
      height: 200,
      flipInterval: 6000
    });
  } else if (project.title === 'Arkanoid') {
    const img = createStyledImage('assets/Arkanoid.gif', 'Arkanoid Demo');
    mediaBox.appendChild(img);
  } else if (project.title === 'LodeRunner') {
    const img = createStyledImage('assets/LodeRunner.gif', 'LodeRunner Demo');
    mediaBox.appendChild(img);
  } else if (project.title === 'AutoDiff') {
    const img = createStyledImage('assets/autodiff.png', 'AutoDiff Demo');
    mediaBox.appendChild(img);
  } else if (project.title === 'Portfolio Terminal Website') {
    const img = createStyledImage('assets/portfolio_terminal.png', 'Portfolio Terminal Website', '90%', 'contain');
    mediaBox.appendChild(img);
  } else {
    mediaBox.textContent = 'Project media coming soon...';
  }
}

/**
 * Creates toolstack container for a project
 * @param {Array} tools - Array of tool objects with name property
 * @returns {HTMLElement} The tools container element
 */
function createToolsContainer(tools) {
  if (!tools || !tools.length) return null;
  
  const toolsContainer = document.createElement('div');
  toolsContainer.className = 'tools-container';
  toolsContainer.style.display = 'flex';
  toolsContainer.style.gap = '0.6rem';
  toolsContainer.style.justifyContent = 'center';
  toolsContainer.style.alignItems = 'center';
  toolsContainer.style.margin = '1rem 0 1.2rem 0';
  toolsContainer.style.flexWrap = 'wrap';
  toolsContainer.style.minHeight = '2rem'; // Ensure minimum height for consistency
  
  tools.forEach(tool => {
    const toolBadge = document.createElement('span');
    toolBadge.className = 'tool-badge';
    toolBadge.textContent = tool.name;
    
    // Set initial styles
    toolBadge.style.display = 'inline-block';
    toolBadge.style.padding = '0.4em 1.2em';
    toolBadge.style.background = 'linear-gradient(135deg, rgba(122, 224, 202, 0.08), rgba(81, 153, 117, 0.12))';
    toolBadge.style.color = '#7ae0ca';
    toolBadge.style.fontSize = '0.9rem';
    toolBadge.style.fontWeight = '600';
    toolBadge.style.borderRadius = '20px';
    toolBadge.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(122, 224, 202, 0.1), inset 0 1px 0 rgba(122, 224, 202, 0.1)';
    toolBadge.style.border = '1px solid rgba(122, 224, 202, 0.25)';
    toolBadge.style.letterSpacing = '0.02em';
    toolBadge.style.margin = '0';
    toolBadge.style.whiteSpace = 'nowrap';
    toolBadge.style.textShadow = '0 0 6px rgba(122, 224, 202, 0.3)';
    toolBadge.style.transition = 'all 0.2s ease';
    toolBadge.style.position = 'relative';
    toolBadge.style.overflow = 'hidden';
    
    // Add hover effects
    toolBadge.addEventListener('mouseenter', () => {
      toolBadge.style.background = 'linear-gradient(135deg, rgba(122, 224, 202, 0.15), rgba(81, 153, 117, 0.2))';
      toolBadge.style.borderColor = 'rgba(122, 224, 202, 0.5)';
      toolBadge.style.transform = 'translateY(-1px)';
      toolBadge.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.4), 0 2px 4px rgba(122, 224, 202, 0.2), inset 0 1px 0 rgba(122, 224, 202, 0.2)';
    });
    
    toolBadge.addEventListener('mouseleave', () => {
      toolBadge.style.background = 'linear-gradient(135deg, rgba(122, 224, 202, 0.08), rgba(81, 153, 117, 0.12))';
      toolBadge.style.borderColor = 'rgba(122, 224, 202, 0.25)';
      toolBadge.style.transform = 'translateY(0)';
      toolBadge.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(122, 224, 202, 0.1), inset 0 1px 0 rgba(122, 224, 202, 0.1)';
    });
    
    toolsContainer.appendChild(toolBadge);
  });
  
  return toolsContainer;
}

/**
 * Project data with descriptions and tool stacks
 */
const projectsData = [
  {
    title: 'Chess Engine',
    desc: 'Chess engine that evaluates variant positions and selects the strongest moves, reaching over 2300 ELO strength.',
    link: 'https://github.com/tkchmax/ChessEngine',
    tools: [
      { name: 'C/C++', img: '' },
      { name: 'STL', img: '' },
      { name: 'Game Theory', img: '' },
    ]
  },
  {
    title: 'Text To Sign Language',
    desc: 'Transformer-based system for sign language video generation, achieving state-of-the-art accuracy in pose keypoints from text.',
    link: 'https://github.com/tkchmax/TextToSignLanguageVideos',
    tools: [
      { name: 'Python', img: '' },
      { name: 'PyTorch', img: '' },
      { name: 'NLP', img: '' },
    ]
  },
  {
    title: 'AutoDiff',
    desc: 'C++ machine learning framework developed from scratch, enabling model definition, training, and workflows like TensorFlow.',
    link: 'https://github.com/tkchmax/AutoDiff',
    tools: [
      { name: 'C++', img: '' },
      { name: 'STL', img: '' },
      { name: 'ML', img: '' },
    ]
  },
      {
    title: 'Portfolio Terminal Website',
    desc: 'An interactive portfolio website that simulates a terminal.',
    link: 'https://github.com/tkchmax/tkchmax.github.io',
    tools: [
      { name: 'HTML', img: '' },
      { name: 'CSS', img: '' },
      { name: 'JavaScript', img: '' }
    ]
  },
  {
    title: 'Arkanoid',
    desc: 'Classic Arkanoid remake in C++ coded entirely from scratch, featuring custom physics and graphics.',
    link: 'https://github.com/tkchmax/Arkanoid',
    tools: [
      { name: 'C++', img: '' },
      { name: 'CMAKE', img: '' },
      { name: 'SDL2', img: '' },
    ]
  },
  {
    title: 'LodeRunner',
    desc: 'LodeRunner clone written in C++ from scratch.',
    link: 'https://github.com/tkchmax/LodeRunner',
    tools: [
      { name: 'C++', img: '' },
      { name: 'CMAKE', img: '' },
      { name: 'SDL2', img: '' },
    ]
  },
];

/**
 * Creates a project box element for display
 * @param {Object} project - Project data object
 * @returns {HTMLElement} The styled project box element
 */
function createProjectBox(project) {
  const box = createResultContainer('project-box', {
    maxWidth: '400px',
    maxHeight: '750px',
    minWidth: '300px',
    padding: '1rem 1.2rem 1rem 1.2rem',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start',
    fontWeight: 'bold',
    fontSize: '1.1rem',
    flex: '0 0 calc(15vw + 15vh)',
    overflowY: 'auto',
    overflowX: 'hidden',
    position: 'relative'
  });

  // Create and populate media box
  const mediaBox = createMediaBox();
  populateMediaBox(mediaBox, project);
  box.appendChild(mediaBox);

  // Create title element with fixed height
  const titleDiv = document.createElement('div');
  titleDiv.textContent = project.title;
  titleDiv.style.fontSize = '1.35rem';
  titleDiv.style.color = '#7ae0ca';
  titleDiv.style.fontWeight = '700';
  titleDiv.style.textShadow = '0 0 10px rgba(122, 224, 202, 0.3)';
  titleDiv.style.letterSpacing = '0.02em';
  titleDiv.style.lineHeight = '1.3';
  titleDiv.style.height = '3.2rem';
  titleDiv.style.display = 'flex';
  titleDiv.style.alignItems = 'center';
  titleDiv.style.justifyContent = 'center';
  box.appendChild(titleDiv);

  // Create description element with flexible height
  const descDiv = document.createElement('div');
  descDiv.textContent = project.desc;
  descDiv.style.fontWeight = '400';
  descDiv.style.fontSize = '0.95rem';
  descDiv.style.color = '#c9cadd';
  descDiv.style.lineHeight = '1.5';
  descDiv.style.opacity = '0.9';
  descDiv.style.padding = '0.5rem';
  descDiv.style.minHeight = '5rem'; 
  descDiv.style.maxHeight = '5rem'; 
  descDiv.style.display = 'block'; 
  descDiv.style.whiteSpace = 'normal';
  // Add subtle scrollbar styling for better visibility
  descDiv.style.scrollbarWidth = 'thin';
  descDiv.style.scrollbarColor = '#7ae0ca #2a2a2a';
  box.appendChild(descDiv);

  // Create and append tools container with fixed height
  const toolsContainer = createToolsContainer(project.tools);
  if (toolsContainer) {
    toolsContainer.style.minHeight = '1.5rem'; // Ensure minimum height for tools section
    toolsContainer.style.height = 'auto'; // Allow height to expand when tools wrap
    toolsContainer.style.alignItems = 'center';
    box.appendChild(toolsContainer);
  } else {
    // Create empty spacer if no tools
    const spacer = document.createElement('div');
    spacer.style.height = '1.5rem';
    // spacer.style.margin = '0.5rem 0 1.5rem 0';
    box.appendChild(spacer);
  }

  // Create buttons container at fixed position
  const buttonsContainer = document.createElement('div');
  buttonsContainer.style.paddingTop = '0.5rem';
  buttonsContainer.style.background = 'transparent';
  buttonsContainer.style.flexShrink = '0'; // Prevent buttons from shrinking
  buttonsContainer.style.display = 'flex';
  buttonsContainer.style.flexWrap = 'wrap';
  buttonsContainer.style.gap = '0.5rem'; // Add gap between buttons
  buttonsContainer.style.justifyContent = 'center';
  buttonsContainer.style.alignItems = 'center';

  // Create main project link button
  const viewProjectBtn = document.createElement('a');
  viewProjectBtn.href = project.link;
  viewProjectBtn.target = '_blank';
  viewProjectBtn.textContent = 'View Project';
  viewProjectBtn.style.color = '#7ae0ca';
  viewProjectBtn.style.textDecoration = 'none';
  viewProjectBtn.style.fontWeight = '600';
  viewProjectBtn.style.fontSize = '0.95rem';
  viewProjectBtn.style.padding = '0.5rem 1.2rem';
  viewProjectBtn.style.border = '1px solid rgba(122, 224, 202, 0.4)';
  viewProjectBtn.style.borderRadius = '6px';
  viewProjectBtn.style.background = 'transparent';
  viewProjectBtn.style.display = 'inline-block';
  viewProjectBtn.style.transition = 'all 0.3s ease';
  viewProjectBtn.style.textShadow = '0 0 8px rgba(122, 224, 202, 0.2)';

  // Add hover effects for main button
  viewProjectBtn.addEventListener('mouseenter', () => {
    viewProjectBtn.style.background = 'rgba(122, 224, 202, 0.15)';
    viewProjectBtn.style.borderColor = 'rgba(122, 224, 202, 0.7)';
    viewProjectBtn.style.transform = 'translateY(-1px)';
    viewProjectBtn.style.boxShadow = '0 4px 12px rgba(122, 224, 202, 0.2)';
  });

  viewProjectBtn.addEventListener('mouseleave', () => {
    viewProjectBtn.style.background = 'transparent';
    viewProjectBtn.style.borderColor = 'rgba(122, 224, 202, 0.4)';
    viewProjectBtn.style.transform = 'translateY(0)';
    viewProjectBtn.style.boxShadow = 'none';
  });

  buttonsContainer.appendChild(viewProjectBtn);

  // Add paper link for Text To Sign Language project
  if (project.title === 'Text To Sign Language') {
    const paperBtn = document.createElement('a');
    paperBtn.href = 'https://drive.google.com/file/d/1ms7PmqdPyuO1Jjpn4gaUgD-DLQdj4I3L/view?usp=sharing';
    paperBtn.target = '_blank';
    paperBtn.textContent = 'Article';
    paperBtn.style.color = '#ff9500';
    paperBtn.style.textDecoration = 'none';
    paperBtn.style.fontWeight = '600';
    paperBtn.style.fontSize = '0.95rem';
    paperBtn.style.padding = '0.5rem 1.2rem';
    paperBtn.style.border = '1px solid rgba(255, 149, 0, 0.4)';
    paperBtn.style.borderRadius = '6px';
    paperBtn.style.background = 'transparent';
    paperBtn.style.display = 'inline-block';
    paperBtn.style.transition = 'all 0.3s ease';
    paperBtn.style.textShadow = '0 0 8px rgba(255, 149, 0, 0.2)';
    // marginLeft removed - using flexbox gap instead

    // Add hover effects for paper button
    paperBtn.addEventListener('mouseenter', () => {
      paperBtn.style.background = 'rgba(255, 149, 0, 0.15)';
      paperBtn.style.borderColor = 'rgba(255, 149, 0, 0.7)';
      paperBtn.style.transform = 'translateY(-1px)';
      paperBtn.style.boxShadow = '0 4px 12px rgba(255, 149, 0, 0.2)';
    });

    paperBtn.addEventListener('mouseleave', () => {
      paperBtn.style.background = 'transparent';
      paperBtn.style.borderColor = 'rgba(255, 149, 0, 0.4)';
      paperBtn.style.transform = 'translateY(0)';
      paperBtn.style.boxShadow = 'none';
    });

    buttonsContainer.appendChild(paperBtn);
  }

  box.appendChild(buttonsContainer);
  return box;
}

/**
 * Creates the projects container with all project boxes
 * @returns {HTMLElement} The complete projects container
 */
function createProjectsContainer() {
  // Create main container for projects section
  const mainContainer = createResultContainer('projects-main-container', {
    display: 'flex',
    flexDirection: 'column',
    background: 'transparent',
    padding: 'calc(0.3vw) calc(0.5rem + 0.5vw)',
    backdropFilter: 'blur(12px)',
    maxWidth: '95vw',
    minWidth: '300px',
    height: 'fit-content',
    overflow: 'visible',
    boxSizing: 'border-box',
  });

  // Create projects header
  const projectsHeader = document.createElement('div');
  projectsHeader.style.fontSize = '1.4rem';
  projectsHeader.style.color = '#7ae0ca';
  projectsHeader.style.fontWeight = '700';
  projectsHeader.style.marginBottom = '0.2rem';
  projectsHeader.style.textAlign = 'center';
  projectsHeader.style.borderBottom = '2px solid #519975';
  projectsHeader.style.paddingBottom = '0.5rem';
  projectsHeader.style.textShadow = '0 0 10px rgba(122, 224, 202, 0.3)';
  projectsHeader.style.letterSpacing = '0.02em';
  projectsHeader.style.display = 'flex';
  projectsHeader.style.alignItems = 'center';
  projectsHeader.style.justifyContent = 'center';
  projectsHeader.style.gap = '0.3rem';

  // Create rocket image
  const rocketImg = document.createElement('img');
  rocketImg.src = 'assets/rocket.png';
  rocketImg.alt = 'Rocket';
  rocketImg.id = 'rocket-launch';
  rocketImg.style.width = '3rem';
  rocketImg.style.height = '3rem';
  rocketImg.style.verticalAlign = 'middle';
  rocketImg.style.cursor = 'pointer';
  rocketImg.style.transition = 'transform 0.2s ease';

  // Create header text
  const headerText = document.createElement('span');
  headerText.textContent = 'Projects';

  projectsHeader.appendChild(rocketImg);
  projectsHeader.appendChild(headerText);
  mainContainer.appendChild(projectsHeader);

  // Initialize rocket functionality from launch-rocket.js
  const rocketElement = projectsHeader.querySelector('#rocket-launch');
  if (rocketElement && typeof window.setupRocketLaunch === 'function') {
    window.setupRocketLaunch(rocketElement);
  }

  // Create a container with hidden scrollbar for the projects
  const resultContainer = createResultContainer('project-result', {
    display: 'flex',
    flexDirection: 'row',
    overflowX: 'hidden', // Hide scrollbar
    overflowY: 'hidden',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: '2rem',
    padding: '0',
    border: 'none',
    borderWidth: '0',
    borderStyle: 'none',
    outline: 'none',
    boxShadow: 'none',
    flexShrink: '0',
    background: 'transparent',
    margin: '0',
    scrollBehavior: 'smooth',
    // marginBottom: '1rem'
  });

  // Create and append all project boxes
  projectsData.forEach(project => {
    const projectBox = createProjectBox(project);
    resultContainer.appendChild(projectBox);
  });

  mainContainer.appendChild(resultContainer);

  // Create navigation arrows container at the bottom
  const arrowsContainer = document.createElement('div');
  arrowsContainer.style.display = 'flex';
  arrowsContainer.style.justifyContent = 'center';
  arrowsContainer.style.alignItems = 'center';
  arrowsContainer.style.gap = 'clamp(0.3rem, 1vw, 0.8rem)';
  arrowsContainer.style.background = 'rgba(8, 29, 45, 0.6)';
  arrowsContainer.style.border = '1px solid rgba(122, 224, 202, 0.3)';
  arrowsContainer.style.borderRadius = 'clamp(4px, 1vw, 8px)';
  arrowsContainer.style.padding = 'clamp(0.2rem, 1vw, 0.6rem) clamp(0.4rem, 1.5vw, 1rem)';
  arrowsContainer.style.backdropFilter = 'blur(10px)';
  arrowsContainer.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.3), 0 1px 4px rgba(122, 224, 202, 0.1)';
  arrowsContainer.style.width = 'fit-content';
  arrowsContainer.style.margin = '1rem auto';
  arrowsContainer.style.maxWidth = '40vw';

  // Create left arrow
  const leftArrow = document.createElement('button');
  leftArrow.innerHTML = '&#9664;'; // Left arrow unicode
  leftArrow.style.background = 'rgba(0, 0, 0, 0.8)';
  leftArrow.style.border = '1px solid rgba(122, 224, 202, 0.4)';
  leftArrow.style.borderRadius = 'clamp(2px, 0.5vw, 6px)';
  leftArrow.style.color = '#7ae0ca';
  leftArrow.style.fontSize = 'clamp(0.9rem, 2vw, 1.1rem)';
  leftArrow.style.width = 'clamp(1.8rem, 4vw, 2.2rem)';
  leftArrow.style.height = 'clamp(1.8rem, 4vw, 2.2rem)';
  leftArrow.style.cursor = 'pointer';
  leftArrow.style.display = 'flex';
  leftArrow.style.alignItems = 'center';
  leftArrow.style.justifyContent = 'center';
  leftArrow.style.transition = 'all 0.3s ease';
  leftArrow.style.flexShrink = '0';
  leftArrow.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.5)';

  // Create right arrow
  const rightArrow = document.createElement('button');
  rightArrow.innerHTML = '&#9654;'; // Right arrow unicode
  rightArrow.style.background = 'rgba(0, 0, 0, 0.8)';
  rightArrow.style.border = '1px solid rgba(122, 224, 202, 0.4)';
  rightArrow.style.borderRadius = 'clamp(2px, 0.5vw, 6px)';
  rightArrow.style.color = '#7ae0ca';
  rightArrow.style.fontSize = 'clamp(0.9rem, 2vw, 1.1rem)';
  rightArrow.style.width = 'clamp(1.8rem, 4vw, 2.2rem)';
  rightArrow.style.height = 'clamp(1.8rem, 4vw, 2.2rem)';
  rightArrow.style.cursor = 'pointer';
  rightArrow.style.display = 'flex';
  rightArrow.style.alignItems = 'center';
  rightArrow.style.justifyContent = 'center';
  rightArrow.style.transition = 'all 0.3s ease';
  rightArrow.style.flexShrink = '0';
  rightArrow.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.5)';

  // Add hover effects for arrows
  [leftArrow, rightArrow].forEach(arrow => {
    arrow.addEventListener('mouseenter', () => {
      arrow.style.background = 'rgba(0, 0, 0, 0.95)';
      arrow.style.borderColor = 'rgba(122, 224, 202, 0.7)';
      arrow.style.transform = 'scale(1.05)';
      arrow.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.7), 0 0 15px rgba(122, 224, 202, 0.3)';
    });

    arrow.addEventListener('mouseleave', () => {
      arrow.style.background = 'rgba(0, 0, 0, 0.8)';
      arrow.style.borderColor = 'rgba(122, 224, 202, 0.4)';
      arrow.style.transform = 'scale(1)';
      arrow.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.5)';
    });
  });

  // Add navigation functionality
  function getScrollAmount() {
    const projectBox = resultContainer.querySelector('.project-box');
    if (projectBox) {
      const boxWidth = projectBox.offsetWidth;
      const containerStyle = window.getComputedStyle(resultContainer);
      const gap = parseFloat(containerStyle.gap) || 32; // fallback to 2rem = 32px
      return boxWidth + gap;
    }
    return 350; // fallback value
  }

  leftArrow.addEventListener('click', () => {
    resultContainer.scrollBy({
      left: -getScrollAmount(),
      behavior: 'smooth'
    });
  });

  rightArrow.addEventListener('click', () => {
    resultContainer.scrollBy({
      left: getScrollAmount(),
      behavior: 'smooth'
    });
  });

  // Update arrow visibility based on scroll position
  function updateArrowVisibility() {
    const isAtStart = resultContainer.scrollLeft <= 0;
    const isAtEnd = resultContainer.scrollLeft >= resultContainer.scrollWidth - resultContainer.clientWidth - 10;
    
    leftArrow.style.opacity = isAtStart ? '0.4' : '1';
    leftArrow.style.cursor = isAtStart ? 'not-allowed' : 'pointer';
    
    rightArrow.style.opacity = isAtEnd ? '0.4' : '1';
    rightArrow.style.cursor = isAtEnd ? 'not-allowed' : 'pointer';
  }

  // Listen for scroll events to update arrow visibility
  resultContainer.addEventListener('scroll', updateArrowVisibility);

  // Initial arrow visibility update
  setTimeout(updateArrowVisibility, 100);

  // Assemble the arrows container
  arrowsContainer.appendChild(leftArrow);
  arrowsContainer.appendChild(rightArrow);

  // Add the arrows container to the main container
  mainContainer.appendChild(arrowsContainer);
  
  return mainContainer;
}

/**
 * Main function to handle the projects command
 * Displays all projects in a horizontal scrollable container
 */
function handleProjectsCommand() {
  // Get required DOM elements
  const terminal = document.getElementById('terminal');
  const before = document.getElementById('before');
  
  if (!terminal || !before) {
    console.error('Required DOM elements not found');
    return;
  }

  // Create and insert the projects container
  const projectsContainer = createProjectsContainer();
  terminal.insertBefore(projectsContainer, before);
}

// Export the main function for use in main.js
window.handleProjectsCommand = handleProjectsCommand;
