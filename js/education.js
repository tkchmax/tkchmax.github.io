/**
 * Education module - handles the education command functionality
 */

const educationData = [
  { 
    title: 'Bachelor of Science in Computer Science', 
    desc: 'Kiyv National Polytechnic Institute',
    country: 'Ukraine',
    years: '2019 - 2023',
    link: 'https://kpi.ua/en/',
    achievements: [
      {
        title: 'Academic Excellence',
        description: 'Was awarded a scholarship due to outstanding academic performance under government merit scheme.',
      },
      {
        title: 'First-class honors',
        description: 'Graduated with an overall grade of 84%.'
      }
    ]
  },
  { 
    title: 'Master of Science in Data Science and Machine Learning', 
    desc: 'University of Bath',
    country: 'UK',
    years: '2023 - 2025',
    link: 'https://www.bath.ac.uk/',
    achievements: [
      {
        title: 'Global Leaders Scholarship',
        description: 'Awarded £5,000 scholarship in recognition of academic excellence.',
        link: 'https://www.bath.ac.uk/campaigns/global-leaders-scholarship/'
      },
      {
        title: 'Research',
        description: 'Completed research paper in Sign Language Production (SLP) field.',
        link: 'https://drive.google.com/file/d/1ms7PmqdPyuO1Jjpn4gaUgD-DLQdj4I3L/view'
      }
    ]
  }
];

const certificationsData = [
  {
    title: 'Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization',
    org: 'DeepLearning.AI',
    year: '2021'
  },
  {
    title: 'Supervised Machine Learning: Regression and Classification',
    org: 'DeepLearning.AI',
    year: '2022'
  },
  {
    title: 'Neural Networks and Deep Learning',
    org: 'DeepLearning.AI',
    year: '2022'
  },
  {
    title: 'Intro to Federated Learning',
    org: 'DeepLearning.AI',
    year: '2025'
  }
];

/**
 * Creates an education box element
 * @param {Object} education - Education data object
 * @param {number} index - Index of the education item
 * @returns {HTMLElement} The styled education box element
 */
function createEducationBox(education, index) {
  const box = createResultContainer('education-box', {
    padding: 'calc(0.8rem + 0.5vw) calc(1rem + 0.5vw)',
    marginLeft: '10px',
    marginBottom: '0rem',
    width: 'calc(25vw + 15vh)',
    maxWidth: '600px',
    minWidth: '300px',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: 'clamp(0.9rem, 0.8rem + 0.3vw, 1.1rem)',
    position: 'relative',
    flex: '0 0 calc(25vw + 15vh)',
    boxSizing: 'border-box',
    // Animation properties
    opacity: '0',
    transform: 'translateY(20px)',
    animation: `fadeInUp 0.6s ease-out forwards ${index * 0.2}s`
  });

  const titleEl = document.createElement('div');
  titleEl.textContent = education.title;
  titleEl.style.marginBottom = '0.8rem';
  titleEl.style.fontSize = 'clamp(1.1rem, 1rem + 0.4vw, 1.4rem)';
  titleEl.style.color = '#7ae0ca';
  titleEl.style.fontWeight = '700';
  titleEl.style.textShadow = '0 0 10px rgba(122, 224, 202, 0.3)';
  titleEl.style.letterSpacing = '0.02em';
  titleEl.style.lineHeight = '1.3';
  titleEl.style.height = '3.2rem';
  titleEl.style.display = 'flex';
  titleEl.style.alignItems = 'center';
  titleEl.style.justifyContent = 'flex-start';

  const descEl = document.createElement('div');
  
  // Create description text element
  const descText = document.createElement('div');
  descText.textContent = education.desc;
  descText.style.color = '#7ae0ca';
  descText.style.fontWeight = '600';
  descText.style.marginBottom = '0.6rem';
  descText.style.fontSize = 'clamp(0.85rem, 0.8rem + 0.25vw, 1rem)';
  descText.style.lineHeight = '1.4';
  descText.style.letterSpacing = '0.2px';
  
  // Create meta info container
  const metaInfo = document.createElement('div');
  metaInfo.style.color = '#c9cadd';
  metaInfo.style.fontSize = 'clamp(0.75rem, 0.7rem + 0.2vw, 0.9rem)';
  metaInfo.style.opacity = '0.85';
  metaInfo.style.fontWeight = '400';
  metaInfo.style.letterSpacing = '0.3px';
  metaInfo.style.display = 'flex';
  metaInfo.style.alignItems = 'center';
  metaInfo.style.gap = '0.5rem';
  
  const countryTag = document.createElement('span');
  countryTag.textContent = education.country;
  countryTag.style.background = 'rgba(122, 224, 202, 0.1)';
  countryTag.style.padding = 'clamp(0.15rem, 0.1rem + 0.1vw, 0.25rem) clamp(0.4rem, 0.3rem + 0.2vw, 0.6rem)';
  countryTag.style.borderRadius = 'clamp(8px, 6px + 0.5vw, 14px)';
  countryTag.style.fontSize = 'clamp(0.8rem, 0.75rem + 0.2vw, 1rem)';
  
  const separator = document.createElement('span');
  separator.textContent = '•';
  separator.style.color = '#7ae0ca';
  separator.style.opacity = '0.7';
  separator.style.fontSize = 'clamp(0.85rem, 0.8rem + 0.15vw, 1rem)';
  
  const yearsTag = document.createElement('span');
  yearsTag.textContent = education.years;
  yearsTag.style.background = 'rgba(201, 202, 221, 0.1)';
  yearsTag.style.padding = 'clamp(0.15rem, 0.1rem + 0.1vw, 0.25rem) clamp(0.4rem, 0.3rem + 0.2vw, 0.6rem)';
  yearsTag.style.borderRadius = 'clamp(8px, 6px + 0.5vw, 14px)';
  yearsTag.style.fontSize = 'clamp(0.8rem, 0.75rem + 0.2vw, 1rem)';
  
  // Append elements to meta info
  metaInfo.appendChild(countryTag);
  metaInfo.appendChild(separator);
  metaInfo.appendChild(yearsTag);
  
  // Append elements to main container
  descEl.appendChild(descText);
  descEl.appendChild(metaInfo);
  
  descEl.style.padding = 'clamp(0.75rem, 0.6rem + 0.3vw, 1.2rem)';
  descEl.style.background = 'linear-gradient(135deg, rgba(122, 224, 202, 0.05), rgba(122, 224, 202, 0.02))';
  descEl.style.border = '1px solid rgba(122, 224, 202, 0.2)';
  descEl.style.borderRadius = 'clamp(6px, 4px + 0.4vw, 10px)';
  descEl.style.marginBottom = 'clamp(0.6rem, 0.5rem + 0.2vw, 1rem)';
  descEl.style.transition = 'all 0.3s ease';
  descEl.style.boxShadow = '0 3px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(122, 224, 202, 0.1)';
  descEl.style.height = 'auto';
  descEl.style.minHeight = '4rem';
  descEl.style.width = '100%';
  descEl.style.boxSizing = 'border-box';
  descEl.style.position = 'relative';
  
  // Make university section clickable if link is provided
  if (education.link) {
    descEl.style.cursor = 'pointer';
    
    descEl.addEventListener('click', () => {
      window.open(education.link, '_blank', 'noopener,noreferrer');
    });
  }
  
  // Add subtle glow effect on hover
  descEl.addEventListener('mouseenter', () => {
    descEl.style.transform = 'translateY(-2px)';
    descEl.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.15), 0 2px 6px rgba(122, 224, 202, 0.2)';
    descEl.style.borderColor = 'rgba(122, 224, 202, 0.3)';
    descEl.style.background = 'linear-gradient(135deg, rgba(122, 224, 202, 0.08), rgba(122, 224, 202, 0.03))';
  });
  
  descEl.addEventListener('mouseleave', () => {
    descEl.style.transform = 'translateY(0)';
    descEl.style.boxShadow = '0 3px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(122, 224, 202, 0.1)';
    descEl.style.borderColor = 'rgba(122, 224, 202, 0.2)';
    descEl.style.background = 'linear-gradient(135deg, rgba(122, 224, 202, 0.05), rgba(122, 224, 202, 0.02))';
  });

  // Achievements section
  const achievementsSection = document.createElement('div');
  achievementsSection.style.paddingTop = '0.8rem';
  achievementsSection.style.borderTop = '1px solid rgba(122, 224, 202, 0.2)';
  achievementsSection.style.minHeight = '8rem';
  achievementsSection.style.display = 'flex';
  achievementsSection.style.flexDirection = 'column';

  const achievementsHeader = document.createElement('div');
  achievementsHeader.textContent = 'Key Achievements';
  achievementsHeader.style.fontSize = 'clamp(0.95rem, 0.9rem + 0.2vw, 1.1rem)';
  achievementsHeader.style.color = '#7ae0ca';
  achievementsHeader.style.fontWeight = '600';
  achievementsHeader.style.marginBottom = '0.6rem';
  achievementsHeader.style.textShadow = '0 0 8px rgba(122, 224, 202, 0.3)';
  achievementsHeader.style.flexShrink = '0';

  const achievementsList = document.createElement('div');
  achievementsList.style.display = 'flex';
  achievementsList.style.flexDirection = 'column';
  achievementsList.style.gap = '0.5rem';
  achievementsList.style.flex = '1';
  achievementsList.style.overflow = 'hidden';

  education.achievements.forEach((achievement) => {
    const item = document.createElement('div');
    item.style.fontSize = 'clamp(0.8rem, 0.75rem + 0.2vw, 0.95rem)';
    item.style.color = '#c9cadd';
    item.style.padding = '0.4rem 0.6rem';
    item.style.background = 'rgba(122, 224, 202, 0.05)';
    item.style.borderLeft = '3px solid rgba(122, 224, 202, 0.3)';
    item.style.borderRadius = '4px';

    // Make the entire box clickable if link is provided
    if (achievement.link) {
      item.style.cursor = 'pointer';
      item.style.transition = 'all 0.2s ease';
      
      item.addEventListener('click', () => {
        window.open(achievement.link, '_blank', 'noopener,noreferrer');
      });
      
      item.addEventListener('mouseenter', () => {
        item.style.background = 'rgba(122, 224, 202, 0.1)';
        item.style.borderLeft = '3px solid rgba(122, 224, 202, 0.5)';
        item.style.transform = 'translateX(2px)';
      });
      
      item.addEventListener('mouseleave', () => {
        item.style.background = 'rgba(122, 224, 202, 0.05)';
        item.style.borderLeft = '3px solid rgba(122, 224, 202, 0.3)';
        item.style.transform = 'translateX(0)';
      });
    }

    const strong = document.createElement('strong');
    strong.textContent = achievement.title + ':';
    strong.style.color = '#7ae0ca';

    const desc = document.createTextNode(' ' + achievement.description);

    item.appendChild(strong);
    item.appendChild(desc);

    achievementsList.appendChild(item);
  });

  achievementsSection.appendChild(achievementsHeader);
  achievementsSection.appendChild(achievementsList);

  box.appendChild(titleEl);
  box.appendChild(descEl);
  box.appendChild(achievementsSection);

  return box;
}

/**
 * Creates a certification box element
 * @param {Object} certification - Certification data object
 * @param {number} index - Index for animation delay
 * @returns {HTMLElement} The styled certification box element
 */
function createCertificationBox(certification, index) {
  const certBox = createResultContainer('certification-box', {
    padding: 'calc(0.8rem + 0.4vw) calc(0.6rem + 0.4vw)',
    marginBottom: '1rem',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: 'clamp(0.8rem, 0.75rem + 0.15vw, 0.9rem)',
    minHeight: 'auto',
    background: 'linear-gradient(145deg, rgba(8, 29, 45, 0.7), rgba(16, 35, 52, 0.9))',
    border: '1px solid rgba(122, 224, 202, 0.2)',
    // Animation properties
    opacity: '0',
    transform: 'translateX(30px)',
    animation: `slideInLeft 0.5s ease-out forwards ${index * 0.1 + 0.3}s`
  });

  const titleEl = document.createElement('div');
  titleEl.textContent = certification.title;
  titleEl.style.marginBottom = '0.5rem';
  titleEl.style.fontSize = 'clamp(0.85rem, 0.8rem + 0.2vw, 1rem)';
  titleEl.style.color = '#7ae0ca';
  titleEl.style.fontWeight = '600';
  titleEl.style.lineHeight = '1.2';
  titleEl.style.textAlign = 'center';

  const orgEl = document.createElement('div');
  orgEl.textContent = certification.org;
  orgEl.style.fontWeight = 'normal';
  orgEl.style.fontSize = 'clamp(0.75rem, 0.7rem + 0.2vw, 0.9rem)';
  orgEl.style.marginBottom = '0.4rem';
  orgEl.style.color = '#c9cadd';
  orgEl.style.opacity = '0.8';

  const yearEl = document.createElement('div');
  yearEl.textContent = certification.year;
  yearEl.style.background = 'linear-gradient(45deg, #7ae0ca, #519975)';
  yearEl.style.color = '#fff';
  yearEl.style.padding = '0.2rem 0.6rem';
  yearEl.style.borderRadius = '8px';
  yearEl.style.fontSize = 'clamp(0.7rem, 0.65rem + 0.15vw, 0.8rem)';
  yearEl.style.fontWeight = '600';
  yearEl.style.textShadow = '0 0 4px rgba(0,0,0,0.3)';

  certBox.appendChild(titleEl);
  certBox.appendChild(orgEl);
  certBox.appendChild(yearEl);

  // Animate certification box with delay
  setTimeout(() => {
    certBox.style.transition = 'all 0.6s ease-out';
    certBox.style.opacity = '1';
    certBox.style.transform = 'translateX(0)';
  }, 300 + (index * 150)); // Start after 300ms, then 150ms delay between each box

  return certBox;
}

/**
 * Creates the timeline section with education boxes
 * @returns {HTMLElement} The timeline section element
 */
function createTimelineSection() {
  const timelineSection = document.createElement('div');
  timelineSection.style.flex = '0 0 auto';
  timelineSection.style.width = '100%';
  timelineSection.style.position = 'relative';

  // Education header
  const educationHeader = document.createElement('div');
  educationHeader.style.fontSize = 'clamp(1.1rem, 1rem + 0.4vw, 1.4rem)';
  educationHeader.style.color = '#7ae0ca';
  educationHeader.style.fontWeight = '700';
  educationHeader.style.marginBottom = '0.1rem';
  educationHeader.style.textAlign = 'center';
  educationHeader.style.borderBottom = '2px solid #519975';
  educationHeader.style.paddingBottom = '0.5rem';
  educationHeader.style.textShadow = '0 0 10px rgba(122, 224, 202, 0.3)';
  educationHeader.style.letterSpacing = '0.02em';
  educationHeader.style.display = 'flex';
  educationHeader.style.alignItems = 'center';
  educationHeader.style.justifyContent = 'center';
  educationHeader.style.gap = '0.5rem';
  // Add animation to header
  educationHeader.style.opacity = '0';
  educationHeader.style.transform = 'translateY(-10px)';
  educationHeader.style.animation = 'fadeIn 0.5s ease-out forwards';

  const gradImg = document.createElement('img');
  gradImg.src = 'assets/gown.png';
  gradImg.alt = 'Graduation';
  gradImg.style.width = 'calc(1.5rem + 1vw)';
  gradImg.style.height = 'calc(1.4rem + 0.9vw)';
  gradImg.style.filter = 'drop-shadow(0 0 8px rgba(122, 224, 202, 0.3))';

  const headerText = document.createElement('span');
  headerText.textContent = 'Education';

  educationHeader.appendChild(gradImg);
  educationHeader.appendChild(headerText);
  timelineSection.appendChild(educationHeader);

  // Create horizontal container for education boxes
  const educationBoxesContainer = document.createElement('div');
  educationBoxesContainer.style.display = 'flex';
  educationBoxesContainer.style.flexDirection = 'row';
  educationBoxesContainer.style.gap = '1.5rem';
  educationBoxesContainer.style.alignItems = 'flex-start';
  educationBoxesContainer.className = 'education-boxes-container';

  // Add education boxes
  educationData.forEach((education, index) => {
    const educationBox = createEducationBox(education, index);
    educationBoxesContainer.appendChild(educationBox);
  });

  timelineSection.appendChild(educationBoxesContainer);

  return timelineSection;
}

/**
 * Creates the complete education container
 * @returns {HTMLElement} The complete education container
 */
function createEducationContainer() {
  // Create timeline container with responsive layout
  const timelineContainer = createResultContainer('education-result', {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    position: 'relative',
    background: 'transparent',
    border: '1px solid rgba(122, 224, 202, 0.2)',
    borderRadius: '16px',
    padding: 'calc(1rem + 0.5vw) calc(0.5rem + 0.5vw)',
    backdropFilter: 'blur(12px)',
    gap: 'calc(0.5rem + 1vw)',
    width: 'fit-content',
    // maxWidth: 'calc(100vw - 4rem)',
    // margin: '2rem 0',
    // marginRight: '1.5rem',
    minWidth: '300px',
    height: 'fit-content',
    overflow: 'visible',
    boxSizing: 'border-box',
    // maxWidth: 'calc(100% - 3rem)',
    maxWidth: '95vw',
  });

  // Create and add sections
  const timelineSection = createTimelineSection();

  timelineContainer.appendChild(timelineSection);

  return timelineContainer;
}

/**
 * Main function to handle the education command
 * Displays education timeline and related certifications
 */
function handleEducationCommand() {
  // Get required DOM elements
  const terminal = document.getElementById('terminal');
  const before = document.getElementById('before');
  
  if (!terminal || !before) {
    console.error('Required DOM elements not found');
    return;
  }

  // Create and insert the education container
  const educationContainer = createEducationContainer();
  terminal.insertBefore(educationContainer, before);
}

// Export the main function for use in main.js
window.handleEducationCommand = handleEducationCommand;
