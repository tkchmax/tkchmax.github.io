/**
 * Start command handler
 * Displays the ASCII hero and profile info when the terminal starts
 */
function handleStartCommand() {
  if (window.__startAlreadyRan) {
    // Show a message if 'start' is run again
    const msg = document.createElement('div');
    msg.className = 'terminal-line';
    msg.innerHTML = "<span style='color:#7ae0ca'>Whoa there! The terminal is already running at full speed 🚀. Try another command!</span>";
    const terminal = document.getElementById("terminal");
    const before = document.getElementById("before");
    terminal.insertBefore(msg, before);
    scrollToBottom();
    return;
  }
  
  window.__startAlreadyRan = true;
  
  const terminal = document.getElementById("terminal");
  const before = document.getElementById("before");
  
  // Create the content container with ASCII hero and profile info
  const contentContainer = document.createElement('div');
  contentContainer.className = 'content-container';
  contentContainer.style.position = 'relative';
  
  // Create ASCII hero section
  const asciiHero = document.createElement('div');
  asciiHero.className = 'ascii-Hero';
  asciiHero.id = 'ascii-hero';
  asciiHero.setAttribute('role', 'presentation');
  asciiHero.setAttribute('aria-hidden', 'true');
  asciiHero.style.display = 'none';
  
  const asciiArt = document.createElement('pre');
  asciiArt.className = 'ascii';
  asciiArt.id = 'ascii-art';
  
  asciiHero.appendChild(asciiArt);
  
  // Create profile info section
  const profileInfo = document.createElement('section');
  profileInfo.className = 'profile-info';
  profileInfo.id = 'profile-info';
  profileInfo.setAttribute('aria-labelledby', 'profile-heading');
  profileInfo.style.display = 'none';
  profileInfo.style.position = 'relative';
  profileInfo.style.left = '40px';
  profileInfo.style.minWidth = '320px';
  
  // Profile heading
  const profileHeading = document.createElement('h1');
  profileHeading.id = 'profile-heading';
  profileHeading.className = 'sr-only';
  profileHeading.textContent = 'Profile Information';
  profileInfo.appendChild(profileHeading);
  
  // Name info item
  const nameItem = document.createElement('div');
  nameItem.className = 'info-item';
  const nameDiv = document.createElement('div');
  nameDiv.className = 'name';
  const nameIcon = document.createElement('i');
  nameIcon.className = 'fa-solid fa-address-card';
  nameIcon.setAttribute('aria-hidden', 'true');
  const nameSpan = document.createElement('span');
  nameSpan.textContent = 'Maksym Tkachenko';
  nameDiv.appendChild(nameIcon);
  nameDiv.appendChild(nameSpan);
  nameItem.appendChild(nameDiv);
  profileInfo.appendChild(nameItem);
  
  // Resume info item
  const resumeItem = document.createElement('div');
  resumeItem.className = 'info-item';
  const resumeIcon = document.createElement('i');
  resumeIcon.className = 'fa-solid fa-file-invoice';
  resumeIcon.setAttribute('aria-hidden', 'true');
  const resumeSpan = document.createElement('span');
  resumeSpan.textContent = 'Resume';
  const resumeLink = document.createElement('a');
  resumeLink.href = 'https://drive.google.com/file/d/1q4nMw9jsa0_SWG_59sT_tTqbiyYTuaQi/view?usp=sharing';
  resumeLink.className = 'link-text';
  resumeLink.target = '_blank';
  resumeLink.setAttribute('aria-label', 'Download Maksym Tkachenko resume PDF');
  resumeLink.innerHTML = '→ &nbsp;Download my resume';
  resumeItem.appendChild(resumeIcon);
  resumeItem.appendChild(resumeSpan);
  resumeItem.appendChild(resumeLink);
  profileInfo.appendChild(resumeItem);
  
  // GitHub info item
  const githubItem = document.createElement('div');
  githubItem.className = 'info-item';
  const githubIcon = document.createElement('i');
  githubIcon.className = 'fa-brands fa-github';
  githubIcon.setAttribute('aria-hidden', 'true');
  const githubSpan = document.createElement('span');
  githubSpan.textContent = 'GitHub';
  const githubLink = document.createElement('a');
  githubLink.href = 'https://github.com/tkchmax';
  githubLink.className = 'link-text';
  githubLink.target = '_blank';
  githubLink.setAttribute('aria-label', '');
  githubLink.innerHTML = '→ &nbsp;github/tkchmax';
  githubItem.appendChild(githubIcon);
  githubItem.appendChild(githubSpan);
  githubItem.appendChild(githubLink);
  profileInfo.appendChild(githubItem);
  
  // LinkedIn info item
  const linkedinItem = document.createElement('div');
  linkedinItem.className = 'info-item';
  const linkedinIcon = document.createElement('i');
  linkedinIcon.className = 'fa-brands fa-linkedin-in';
  linkedinIcon.setAttribute('aria-hidden', 'true');
  const linkedinSpan = document.createElement('span');
  linkedinSpan.textContent = 'LinkedIn';
  const linkedinLink = document.createElement('a');
  linkedinLink.href = 'https://www.linkedin.com/in/tkchmax';
  linkedinLink.className = 'link-text';
  linkedinLink.target = '_blank';
  linkedinLink.setAttribute('aria-label', '');
  linkedinLink.innerHTML = '→ &nbsp;linkedin.com/tkchmax';
  linkedinItem.appendChild(linkedinIcon);
  linkedinItem.appendChild(linkedinSpan);
  linkedinItem.appendChild(linkedinLink);
  profileInfo.appendChild(linkedinItem);
  
  // Create a flex row wrapper
  const wrapper = document.createElement('div');
  wrapper.id = 'ascii-profile-wrapper';
  wrapper.style.display = 'flex';
  wrapper.style.flexDirection = 'row';
  wrapper.style.alignItems = 'flex-start';
  wrapper.style.gap = '1rem';
  // wrapper.style.margin = '2rem 0';
  
  // Add ASCII hero and profile info to wrapper
  wrapper.appendChild(asciiHero);
  wrapper.appendChild(profileInfo);
  
  // Add wrapper to content container
  contentContainer.appendChild(wrapper);
  
  // Insert the content container into the terminal like other command outputs
  terminal.insertBefore(contentContainer, before);
  
  // Show the ASCII art by making it visible
  asciiHero.style.display = '';
  
  scrollToBottom();
}
