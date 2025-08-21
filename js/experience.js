/**
 * Handles the 'experience' command to display job experiences
 */

function handleExperienceCommand() {
  const terminal = document.getElementById("terminal");
  const before = document.getElementById("before");
  
  if (!terminal || !before) {
    console.error('Terminal elements not found');
    return;
  }

  // Create a container for experiences
  const experienceContainer = createResultContainer('experience-result', {

    display: 'flex',
    flexDirection: 'column',
    background: 'transparent',
    padding: 'calc(1rem + 0.5vw) calc(0.5rem + 0.5vw)',
    backdropFilter: 'blur(12px)',
    gap: 'calc(0.5rem + 1vw)',
    maxWidth: '95vw',
    minWidth: '300px',
    height: 'fit-content',
    overflow: 'visible',
    boxSizing: 'border-box',
  });

  // Experience data - replace with your actual experience
  const experiences = [
    {
      title: 'MSc Researcher',
      company: 'University of Bath',
      location: 'Bath, UK',
      period: 'Feb 2024 - Aug 2024',
      duration: '2+ years',
      description: 'Led development of scalable web applications using modern JavaScript frameworks. Collaborated with cross-functional teams to deliver high-quality software solutions.',
      technologies: ['Python', 'PyTorch', 'Progressive Transformers', 'git'],
      achievements: [
        'Enhanced existing research results on the accuracy of pose keypoints generation from text or glosses.',
        ' Designed a meta-model that improved prediction accuracy from 60% to 93%',
        ' Implemented python scripts for preprocessing and creating a specialised dataset from existing data (PHOENIX14T and How2Sign).',
        'Explored the use of MLP models as approximators for non-differentiable metrics to be used as a loss function during the main model’s training.'
      ]
    },
    {
      title: 'C++ Software Developer',
      company: 'EPAM Systems',
      location: 'Kyiv, Ukraine',
      period: 'Feb 2022 - Dec 2022',
      duration: '2 years',
      description: 'Developed responsive web applications and user interfaces. Worked closely with designers to implement pixel-perfect designs.',
      technologies: ['C++', 'AWS CodeCommit', 'Unreal Engine', 'Amazon GameLift'],
      achievements: [
        'Developed and maintained an Unreal Engine plugin for Amazon GameLift service.',
        'Implemented new features and optimized existing functionality.',
        'Wrote comprehensive unit tests, applying TDD principles to verify code correctness and prevent future regressions.'
      ]
    },
    {
      title: 'C++ Software Developer Intern',
      company: 'EPAM Systems',
      location: 'Kyiv, Ukraine',
      period: 'Nov 2021 - Feb 2022',
      duration: '1 year',
      description: 'Started my career building web applications and learning modern development practices. Contributed to various projects and gained valuable experience.',
      technologies: ['C++', 'STL', 'Git', 'Boost.asio'],
      achievements: [
        'Contributed to internal projects, gaining hands-on experience with C++ and related technologies.',
        'Strengthened Git skills in managing large codebases, focusing on branching, merging, and pull request handling onGitHub.',
        'Assisted in writing unit tests to ensure code stability and reliability.'
      ]
    }
  ];

  // Create timeline header (no cssText, no innerHTML)
  const headerDiv = document.createElement('div');
  headerDiv.style.fontSize = 'clamp(1.1rem, 1rem + 0.4vw, 1.4rem)';
  headerDiv.style.color = '#7ae0ca';
  headerDiv.style.fontWeight = '700';
  headerDiv.style.marginBottom = '0.1rem';
  headerDiv.style.textAlign = 'center';
  headerDiv.style.borderBottom = '2px solid #519975';
  headerDiv.style.paddingBottom = '0.5rem';
  headerDiv.style.textShadow = '0 0 10px rgba(122, 224, 202, 0.3)';
  headerDiv.style.letterSpacing = '0.02em';
  headerDiv.style.display = 'flex';
  headerDiv.style.alignItems = 'center';
  headerDiv.style.justifyContent = 'center';
  headerDiv.style.gap = '0.5rem';

  const headerImg = document.createElement('img');
  headerImg.src = 'assets/case.png';
  headerImg.alt = 'Experience';
  headerImg.style.width = 'calc(1rem + 1vw)';
  headerImg.style.height = 'calc(1rem + 1vw)';
  headerImg.style.filter = 'drop-shadow(0 0 8px rgba(122, 224, 202, 0.3))';

  const headerText = document.createElement('span');
  headerText.textContent = 'Experience';

  headerDiv.appendChild(headerImg);
  headerDiv.appendChild(headerText);
  experienceContainer.appendChild(headerDiv);

  // Create timeline container
  const timelineContainer = document.createElement('div');
  timelineContainer.style.position = 'relative';
  timelineContainer.style.paddingLeft = 'calc(1.5rem + 0.5vw)';
  timelineContainer.style.width = 'fit-content';
  timelineContainer.style.maxWidth = '100%';

  // Add timeline line
  const timelineLine = document.createElement('div');
  timelineLine.style.position = 'absolute';
  timelineLine.style.left = 'calc(0.6rem + 0.15vw)';
  timelineLine.style.top = '0';
  timelineLine.style.bottom = '0';
  timelineLine.style.width = '2px';
  timelineLine.style.background = 'linear-gradient(to bottom, #7ae0ca, #519975)';
  timelineLine.style.borderRadius = '1px';
  timelineContainer.appendChild(timelineLine);

  experiences.forEach((exp, index) => {
    const experienceBox = createResultContainer('experience-box', {
      position: 'relative',
      marginBottom: 'clamp(0.8rem, 0.5rem + 0.5vw, 1.5rem)',
      marginLeft: 'calc(0.5rem + 0.5vw)',
      padding: 'calc(0.8rem + 0.4vw) 0.5vw',
      borderLeft: '3px solid #7ae0ca',
      backgroundColor: 'rgba(8, 29, 45, 0.6)',
      borderRadius: 'clamp(6px, 4px + 0.4vw, 10px)',
      opacity: '0',
      transform: 'translateX(-20px)',
      maxWidth: 'calc(80vw + 10vh)',
      minWidth: '250px',
      width: '90%',
      boxSizing: 'border-box'
    });

    // Job title and company (no cssText, no innerHTML)
    const titleSection = document.createElement('div');
    titleSection.style.marginBottom = 'clamp(0.4rem, 0.3rem + 0.2vw, 0.8rem)';
    titleSection.style.borderBottom = '1px solid rgba(122, 224, 202, 0.3)';
    titleSection.style.paddingBottom = 'clamp(0.6rem, 0.4rem + 0.3vw, 1rem)';
    titleSection.style.marginLeft = 'clamp(0.4rem, 0.3rem + 0.2vw, 0.6rem)';

    const jobTitle = document.createElement('div');
    jobTitle.textContent = exp.title;
    jobTitle.style.fontSize = 'clamp(1.1rem, 1rem + 0.3vw, 1.4rem)';
    jobTitle.style.fontWeight = 'bold';
    jobTitle.style.color = '#fff';
    jobTitle.style.marginBottom = 'clamp(0.1rem, 0.05rem + 0.1vw, 0.3rem)';
    jobTitle.style.lineHeight = '1.3';

    const companyEl = document.createElement('div');
    companyEl.textContent = `${exp.company} • ${exp.location}`;
    companyEl.style.fontSize = 'clamp(0.95rem, 0.9rem + 0.2vw, 1.2rem)';
    companyEl.style.color = '#7ae0ca';
    companyEl.style.marginBottom = 'clamp(0.1rem, 0.05rem + 0.1vw, 0.3rem)';
    companyEl.style.lineHeight = '1.3';

    const periodRow = document.createElement('div');
    periodRow.style.fontSize = 'clamp(0.8rem, 0.75rem + 0.2vw, 1rem)';
    periodRow.style.color = '#c9cadd';
    periodRow.style.display = 'flex';
    periodRow.style.gap = '1rem';
    periodRow.style.flexWrap = 'wrap';

    const periodSpan = document.createElement('span');
    periodSpan.textContent = `📅 ${exp.period}`;

    periodRow.appendChild(periodSpan);

    titleSection.appendChild(jobTitle);
    titleSection.appendChild(companyEl);
    titleSection.appendChild(periodRow);

    experienceBox.appendChild(titleSection);

    // Technologies
    const techSection = document.createElement('div');
    techSection.style.marginBottom = 'clamp(0.4rem, 0.3rem + 0.2vw, 0.8rem)';

    const techTitle = document.createElement('div');
    techTitle.textContent = '🛠️ Technologies:';
    techTitle.style.fontWeight = 'bold';
    techTitle.style.color = '#7ae0ca';
    techTitle.style.marginBottom = 'clamp(0.2rem, 0.15rem + 0.1vw, 0.4rem)';
    techTitle.style.fontSize = 'clamp(0.8rem, 0.75rem + 0.15vw, 1rem)';
    techTitle.style.marginLeft = 'clamp(0.4rem, 0.3rem + 0.2vw, 0.6rem)';

    techSection.appendChild(techTitle);

    const techContainer = document.createElement('div');
    techContainer.style.display = 'flex';
    techContainer.style.flexWrap = 'wrap';
    techContainer.style.gap = 'clamp(0.3rem, 0.2rem + 0.1vw, 0.6rem)';
    techContainer.style.marginLeft = 'clamp(0.4rem, 0.3rem + 0.2vw, 0.6rem)';

    exp.technologies.forEach(tech => {
      const techBadge = document.createElement('span');
      techBadge.textContent = tech;
      techBadge.style.background = 'linear-gradient(45deg, #519975, #7ae0ca)';
      techBadge.style.color = '#fff';
      techBadge.style.padding = 'clamp(0.15em, 0.1em + 0.1vw, 0.3em) clamp(0.5em, 0.4em + 0.2vw, 0.9em)';
      techBadge.style.borderRadius = 'clamp(12px, 10px + 0.5vw, 18px)';
      techBadge.style.fontSize = 'clamp(0.7rem, 0.65rem + 0.15vw, 0.9rem)';
      techBadge.style.fontWeight = '500';
      techBadge.style.boxShadow = '0 2px 4px rgba(0,0,0,0.2)';
      techBadge.style.transition = 'transform 0.2s ease';
      techBadge.style.lineHeight = '1.2';

      techBadge.addEventListener('mouseenter', () => {
        techBadge.style.transform = 'translateY(-2px)';
        techBadge.style.boxShadow = '0 4px 8px rgba(122, 224, 202, 0.3)';
      });
      techBadge.addEventListener('mouseleave', () => {
        techBadge.style.transform = 'translateY(0)';
        techBadge.style.boxShadow = '0 2px 4px rgba(0,0,0,0.2)';
      });

      techContainer.appendChild(techBadge);
    });

    techSection.appendChild(techContainer);
    experienceBox.appendChild(techSection);

    // Achievements
    const achievementsSection = document.createElement('div');
    achievementsSection.style.padding = '0 clamp(0.4rem, 0.3rem + 0.2vw, 0.6rem)';
    const achievementsTitle = document.createElement('div');
    achievementsTitle.style.fontWeight = 'bold';
    achievementsTitle.style.color = '#7ae0ca';
    achievementsTitle.style.marginBottom = 'clamp(0.2rem, 0.15rem + 0.1vw, 0.4rem)';
    achievementsTitle.style.fontSize = 'clamp(0.8rem, 0.75rem + 0.15vw, 1rem)';

    const achievementsList = document.createElement('ul');
    achievementsList.style.margin = '0';
    achievementsList.style.paddingLeft = 'clamp(1rem, 0.8rem + 0.2vw, 1.5rem)';
    achievementsList.style.color = '#e0e0e0';
    achievementsList.style.lineHeight = '1.5';

    exp.achievements.forEach(achievement => {
      const listItem = document.createElement('li');
      listItem.style.marginBottom = 'clamp(0.15rem, 0.1rem + 0.05vw, 0.3rem)';
      listItem.style.fontSize = 'clamp(0.8rem, 0.75rem + 0.15vw, 1rem)';
      listItem.style.lineHeight = '1.4';
      listItem.textContent = achievement;
      achievementsList.appendChild(listItem);
    });

    achievementsSection.appendChild(achievementsList);
    experienceBox.appendChild(achievementsSection);

    timelineContainer.appendChild(experienceBox);
  });

  experienceContainer.appendChild(timelineContainer);

  // Insert the experience container before the input line
  terminal.insertBefore(experienceContainer, before);

  // Animate experience boxes with CSS classes
  const experienceBoxes = experienceContainer.querySelectorAll('.experience-box');
  experienceBoxes.forEach((box, index) => {
    setTimeout(() => {
      box.style.animation = `fadeInLeft 0.6s ease-out forwards`;
    }, index * 200);
  });
}

// Make the function globally accessible
window.handleExperienceCommand = handleExperienceCommand;
