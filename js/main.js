const before = document.getElementById("before");
const command = document.getElementById("typer");
const textarea = document.getElementById("texter");
const terminal = document.getElementById("terminal");
const contentscroll = document.getElementById("contentscroll");

let git = 0;
const commands = [];

function scrollToBottom(smooth = true) {
  if (contentscroll && !window.userScrolledDuringIntro) {
    const targetScrollPosition = contentscroll.scrollHeight - contentscroll.clientHeight;
    
    if (smooth) {
      // Quick smooth scrolling animation with custom easing (same as scrollToElementTop)
      const startPosition = contentscroll.scrollTop;
      const distance = targetScrollPosition - startPosition;
      const duration = Math.min(600, Math.abs(distance) * 0.8); // Quick but proportional to distance
      const startTime = performance.now();
      
      function easeOutQuart(t) {
        return 1 - Math.pow(1 - t, 4);
      }
      
      function animateScroll(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutQuart(progress);
        
        contentscroll.scrollTop = startPosition + (distance * easedProgress);
        
        if (progress < 1) {
          requestAnimationFrame(animateScroll);
        }
      }
      
      requestAnimationFrame(animateScroll);
    } else {
      // Instant scroll
      contentscroll.scrollTop = targetScrollPosition;
    }
  }
}

/**
 * Scroll down until the specified div element is positioned at the top of the viewport
 * @param {HTMLElement|string} targetElement - The DOM element or CSS selector for the element to scroll to
 * @param {number} offsetTop - Optional offset from the top of the viewport in pixels (default: 10)
 * @param {boolean} smoothScroll - Whether to use smooth scrolling animation (default: false)
 * @returns {boolean} - Returns true if scroll was successful, false if element not found
 */
function scrollToElementTop(targetElement, offsetTop = 10, smoothScroll = false) {
  if (!contentscroll) {
    console.warn('Content scroll container not found');
    return false;
  }
  
  // Don't auto-scroll if user has manually scrolled during intro
  if (!window.introSequenceComplete && window.userScrolledDuringIntro) {
    console.log('Skipping automatic scroll - user has manually scrolled');
    return false;
  }
  
  let element = null;
  
  // Handle both DOM element and string selector
  if (typeof targetElement === 'string') {
    element = document.querySelector(targetElement);
  } else if (targetElement instanceof HTMLElement) {
    element = targetElement;
  }
  
  if (!element) {
    console.warn('Target element not found:', targetElement);
    return false;
  }
  
  // Calculate the scroll position needed to put the element at the top
  const elementTop = element.offsetTop;
  const targetScrollPosition = elementTop - offsetTop;
  
  // Ensure we don't scroll beyond the available content
  const maxScrollTop = contentscroll.scrollHeight - contentscroll.clientHeight;
  const finalScrollPosition = Math.min(Math.max(0, targetScrollPosition), maxScrollTop);
  
  if (smoothScroll) {
    // Quick smooth scrolling animation with custom easing
    const startPosition = contentscroll.scrollTop;
    const distance = finalScrollPosition - startPosition;
    const duration = Math.min(600, Math.abs(distance) * 0.8); // Quick but proportional to distance
    const startTime = performance.now();
    
    function easeOutQuart(t) {
      return 1 - Math.pow(1 - t, 4);
    }
    
    function animateScroll(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuart(progress);
      
      contentscroll.scrollTop = startPosition + (distance * easedProgress);
      
      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      }
    }
    
    requestAnimationFrame(animateScroll);
  } else {
    // Instant scroll
    contentscroll.scrollTop = finalScrollPosition;
  }
  
  return true;
}

/**
 * Scroll to a section by finding its result container (scrolls to the last occurrence if multiple exist)
 * @param {string} sectionType - Type of section ('projects', 'education', 'experience', 'skills', 'help', 'certifications')
 * @param {number} offsetTop - Optional offset from top (default: 10)
 * @param {boolean} smoothScroll - Whether to use smooth scrolling (default: true)
 * @returns {boolean} - Returns true if scroll was successful
 */
function scrollToSection(sectionType, offsetTop = 90, smoothScroll = true) {
  let containerSelector = '';
  
  switch (sectionType.toLowerCase()) {
    case 'projects':
      containerSelector = '.projects-main-container';
      break;
    case 'education':
      containerSelector = '.education-result';
      break;
    case 'experience':
      containerSelector = '.experience-result';
      break;
    case 'skills':
      containerSelector = '.skills-result';
      break;
    case 'help':
      containerSelector = '.help-result';
      break;
    case 'certifications':
      // For certifications, find the last terminal-line with "Certifications:"
      const terminalLines = document.querySelectorAll('.terminal-line');
      let lastCertificationLine = null;
      for (let line of terminalLines) {
        if (line.textContent.includes('Certifications:')) {
          lastCertificationLine = line;
        }
      }
      if (lastCertificationLine) {
        return scrollToElementTop(lastCertificationLine, offsetTop, smoothScroll);
      }
      return false;
    default:
      console.warn('Unknown section type:', sectionType);
      return false;
  }
  
  // Find all matching elements and scroll to the last one
  const elements = document.querySelectorAll(containerSelector);
  if (elements.length === 0) {
    console.warn('No elements found for selector:', containerSelector);
    return false;
  }
  
  // Get the last matching element
  const lastElement = elements[elements.length - 1];
  return scrollToElementTop(lastElement, offsetTop, smoothScroll);
}

// =============================================================================
// SCROLL DETECTION FOR INTRO SEQUENCE
// =============================================================================

/**
 * Setup scroll detection to track user manual scrolling during intro
 */
function setupScrollDetection() {
  if (!contentscroll) return;
  
  // Listen for wheel events (scroll button input)
  contentscroll.addEventListener('wheel', function(e) {
    if (!window.introSequenceComplete) {
      window.userScrolledDuringIntro = true;
      console.log('User scroll button detected during intro sequence - stopping automatic scrolling');
    }
  }, { passive: true });
  
  // Listen for touch events on mobile devices
  let touchStartY = 0;
  
  contentscroll.addEventListener('touchstart', function(e) {
    if (!window.introSequenceComplete && e.touches.length === 1) {
      touchStartY = e.touches[0].clientY;
    }
  }, { passive: true });
  
  contentscroll.addEventListener('touchmove', function(e) {
    if (!window.introSequenceComplete && e.touches.length === 1) {
      const touchCurrentY = e.touches[0].clientY;
      const deltaY = Math.abs(touchCurrentY - touchStartY);

      // If user moved finger more than 5px vertically, consider it scrolling
      if (deltaY > 5) {
        window.userScrolledDuringIntro = true;
        console.log('User touch scroll detected during intro sequence - stopping automatic scrolling');
      }
    }
  }, { passive: true });
}

window.addEventListener("keyup", function (e) {
  enterKey(e);
  // scrollToBottom();
});

window.addEventListener("keydown", function () {
  // Exclude mobile devices from automatic keyboard focus
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) 
                   || window.innerWidth < 480 
                   || window.innerHeight < 480;
  
  textarea.focus();
  // Only auto-scroll on desktop to prevent mobile viewport jumping
  if (!isMobile) {
    scrollToBottom();
  }
});

// Mobile keyboard support for command section
document.getElementById("command").addEventListener("touchstart", () => {
  textarea.focus();
   setTimeout(() => {
    document.getElementById("command").scrollIntoView({ behavior: 'smooth', block: 'end' });
    }, 300);
});

textarea.value = "";
command.innerHTML = textarea.value;

function enterKey(e) {
  // Enter key: submit command
  if (e.keyCode === 13) {
    const inputValue = textarea.value;

    // Use the global enhanced commands from index.html
    const enhancedCommands = window.ENHANCED_COMMANDS || {};

    const commandLower = inputValue.trim().toLowerCase();
    const enhancedCommand = enhancedCommands[commandLower];
    
    if (enhancedCommand && enhancedCommand !== commandLower && typeof window.simulateEnhancedCommandEntry === 'function') {
      // Clear the textarea immediately
      textarea.value = "";
      command.innerHTML = "";
      
      // Add original command to history
      if (inputValue.trim()) {
        commands.push(inputValue);
        git = commands.length;
      }

      // Use enhanced command animation for manual input
      window.simulateEnhancedCommandEntry(enhancedCommand, commandLower);
      return;
    }

    // Normal command processing for commands without enhanced versions
    textarea.value = "";
    command.innerHTML = "";

    if (inputValue.trim()) {
      commands.push(inputValue);
      git = commands.length; // Point to end of history
    }

    // Create a new line element for the previous command
    const prevLine = document.createElement("div");
    prevLine.className = "terminal-line";
    prevLine.textContent = "[visitor]~$ " + inputValue;
    terminal.insertBefore(prevLine, before);

    // Handle the command
    if (inputValue.trim()) {
      commander(inputValue.trim());
    }
    scrollToBottom(smooth=false);
    return;
  }

  // Up arrow: previous command
  if (e.keyCode === 38 && git > 0) {
    git -= 1;
    textarea.value = commands[git] || "";
    command.innerHTML = textarea.value;
    scrollToBottom();
    return;
  }

  // Down arrow: next command
  if (e.keyCode === 40 && git < commands.length - 1) {
    git += 1;
    textarea.value = commands[git] || "";
    command.innerHTML = textarea.value;
    scrollToBottom();
    return;
  }

  // Backspace: delete last character from input
  if (e.keyCode === 8) {
    textarea.value = textarea.value.slice(0, -1);
    command.innerHTML = textarea.value;
    scrollToBottom();
    return;
  }

}

function commander(cmd) {
  // Track if 'start' has already been run
  if (typeof window.__startAlreadyRan === 'undefined') window.__startAlreadyRan = false;
  switch (cmd.toLowerCase()) {
    case "help": {
      // Call the help handler from help.js
      if (typeof handleHelpCommand === 'function') {
        handleHelpCommand();
        // Scroll to help section after a delay to ensure DOM is updated
        setTimeout(() => scrollToSection('help'), 200);
      } else {
        console.error('Help module not loaded');
      }
      break;
    }

    case "start": {
      // Call the start handler from start.js
      if (typeof handleStartCommand === 'function') {
        handleStartCommand();
      } else {
        console.error('Start module not loaded');
      }
      break;
    }
    case "certifications": {
      // Call the certifications handler from certifications.js
      if (typeof handleCertificationsCommand === 'function') {
        handleCertificationsCommand();
        // Scroll to certifications section after a delay to ensure DOM is updated
        setTimeout(() => scrollToSection('certifications'), 200);
      } else {
        console.error('Certifications module not loaded');
      }
      break;
    }
    case "clear":
    case "cls":
      setTimeout(function () {
        // Only remove output/result blocks, not the command line or cursor
        const results = terminal.querySelectorAll('.project-result, .education-result, .experience-result, .skills-result, .certifications-result, .help-result, .terminal-line, .education-box, .project-box, .certification-box, .experience-box, .projects-main-container');
        results.forEach(el => el.remove());
        textarea.focus();
      }, 1);
      break;

    case "projects": {
      // Call the projects handler from projects.js
      if (typeof handleProjectsCommand === 'function') {
        handleProjectsCommand();
        // Scroll to projects section after a delay to ensure DOM is updated
        setTimeout(() => scrollToSection('projects'), 200);
      } else {
        console.error('Projects module not loaded');
      }
      break;
    }

    case "education": {
      // Call the education handler from education.js
      if (typeof handleEducationCommand === 'function') {
        handleEducationCommand();
        // Scroll to education section after a delay to ensure DOM is updated
        setTimeout(() => scrollToSection('education'), 200);
      } else {
        console.error('Education module not loaded');
      }
      break;
    }

    case "experience": {
      // Call the experience handler from experience.js
      if (typeof handleExperienceCommand === 'function') {
        handleExperienceCommand();
        // Scroll to experience section after a delay to ensure DOM is updated
        setTimeout(() => scrollToSection('experience'), 200);
      } else {
        console.error('Experience module not loaded');
      }
      break;
    }

    case "skills": {
      // Call the skills handler from skills.js
      if (typeof handleSkillsCommand === 'function') {
        handleSkillsCommand();
        // Scroll to skills section after a delay to ensure DOM is updated
        setTimeout(() => scrollToSection('skills'), 200);
      } else {
        console.error('Skills module not loaded');
      }
      break;
    }

    case "oneko": {
      // Summon the oneko cat
      if (typeof window.showOnekoCat === 'function') {
        // Get current scroll position and adjust spawn coordinates
        const scrollTop = contentscroll ? contentscroll.scrollTop : 0;
        
        window.showOnekoCat({x: window.innerWidth / 2, y: 84 + scrollTop});
        const successDiv = document.createElement('div');
        successDiv.className = 'terminal-line';
        
        // Create ASCII cat art with success message
        const catArt = [
          "&nbsp;/\\_/\\",
          "(&nbsp;o.o&nbsp;)",
          "&nbsp;>&nbsp;^&nbsp;<"
        ].join("<br>");
        
        const message = "Oneko cat summoned! Click to wake/sleep, drag to move, right-click to change color.";
        successDiv.innerHTML = `<span style='color:#7ae0ca'>${catArt} ${message}</span>`;
        terminal.insertBefore(successDiv, before);
      }
      break;
    }

    case "oneko off": {
      window.showOnekoCat(); // Sleep on the profile-info box
      const successDiv = document.createElement('div');
      successDiv.className = 'terminal-line';
      successDiv.innerHTML = "<span style='color:#7ae0ca'>Oneko went to sleep.</span>";
      terminal.insertBefore(successDiv, before);
      break;
    }
    
    default:
        // Funny error message for unknown command
         const funnyMessages = [
              "404: Command not found. Even Google can't help you with that one!",
              "Command not found. Maybe try 'help' before inventing new ones?",
              "Are you trying to hack the mainframe? Because that command doesn't exist!",
              "Nice try! But that's not a real command.",
              "You summoned a command from the void. It didn't answer.",
              "That's not a command, that's a typo with confidence.",
              "Command not recognized. Have you tried turning it off and on again?",
              "You found a non-existent command. Achievement unlocked!",
              "Sorry, we don't serve that command here.",
              "Invalid command. But I admire your creativity!",
              "Command rejected. Syntax crimes are punishable by sarcasm.",
              "Your command did not meet the dress code requirements.",
              "Thanks for interacting with my website! However, this isn’t a real command :)"
        ];
        const msg = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
        // Show as a styled terminal line
        const errorDiv = document.createElement('div');
        errorDiv.className = 'terminal-line';
        errorDiv.innerHTML = `<span style='color:#ff6b6b'>${msg}</span>`;
        terminal.insertBefore(errorDiv, before);
      break;
  }
}

// =============================================================================
// CONFIGURATION AND CONSTANTS
// =============================================================================

// Global flag to track intro sequence completion
window.introSequenceComplete = false;

// Global flag to track if user has manually scrolled during intro
window.userScrolledDuringIntro = false;

const CONFIG = {
  TYPING_SPEED: 10,
  COMMAND_DELAY: 350,
  OUTPUT_DELAY: 500,
  ASCII_CHUNK_SIZE: 8,
  ASCII_DELAY: 1,
  PROFILE_CHUNK_SIZE: 10,
  PROFILE_DELAY: 5,
  INITIAL_DELAY: 1200
};

// ASCII Art as a string (banner)
const ASCII_ART =
`███╗   ███╗ █████╗ ██╗  ██╗███████╗██╗   ██╗███╗   ███╗ ██╗███████╗      
████╗ ████║██╔══██╗██║ ██╔╝██╔════╝╚██╗ ██╔╝████╗ ████║ ██║██╔════╝      
██╔████╔██║███████║█████╔╝ ███████╗ ╚████╔╝ ██╔████╔██║    ███████╗      
██║╚██╔╝██║██╔══██║██╔═██╗ ╚════██║  ╚██╔╝  ██║╚██╔╝██║    ╚════██║      
██║ ╚═╝ ██║██║  ██║██║  ██╗███████║   ██║   ██║ ╚═╝ ██║    ███████║      
╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝     ╚═╝    ╚══════╝      
                                                                       
██████╗  ██████╗ ██████╗ ████████╗███████╗ ██████╗ ██╗     ██╗ ██████╗ 
██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝██╔════╝██╔═══██╗██║     ██║██╔═══██╗
██████╔╝██║   ██║██████╔╝   ██║   █████╗  ██║   ██║██║     ██║██║   ██║
██╔═══╝ ██║   ██║██╔══██╗   ██║   ██╔══╝  ██║   ██║██║     ██║██║   ██║
██║     ╚██████╔╝██║  ██║   ██║   ██║     ╚██████╔╝███████╗██║╚██████╔╝
╚═╝      ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═╝      ╚═════╝ ╚══════╝╚═╝ ╚═════╝`;

const INTRO_SEQUENCE = ['start', 'projects', 'education'];

// Enhanced command mappings - define enhanced versions of commands
const ENHANCED_COMMANDS = {
  'start': 'init portfolio-session --enable-animations --load-info-card',
  'projects': 'pull projects --include-media --scroll',
  'education': 'fetch education-timeline --format=chronological',
  'experience': 'pull experiences --date-start=0',
  'certifications': 'list-credentials --verified --include-badges --sort=date',
  'aboutme': 'cat ~/.profile --include-skills --show-experience',
  'help': 'help',
  'clear': 'clear',
  'cls': 'clear',
  'oneko': 'oneko',
  'oneko off': 'oneko off',
  'skills': 'get skills --display=grid --icons --animate'
};

// Make enhanced commands globally accessible
window.ENHANCED_COMMANDS = ENHANCED_COMMANDS;

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/**
 * Get DOM element safely
 * @param {string} id - Element ID
 * @returns {HTMLElement|null} Element or null if not found
 */
function getElement(id) {
  return document.getElementById(id);
}

/**
 * Execute callback safely if it's a function
 * @param {function} callback - Callback to execute
 * @param {number} delay - Optional delay before execution
 */
function safeCallback(callback, delay = 0) {
  if (typeof callback === 'function') {
    if (delay > 0) {
      setTimeout(callback, delay);
    } else {
      callback();
    }
  }
}

// =============================================================================
// TERMINAL INPUT CONTROL
// =============================================================================

/**
 * Enable or disable the terminal input field.
 * @param {boolean} enabled - If true, enable input; if false, disable input.
 */
function setTerminalInputEnabled(enabled) {
  if (!textarea) return;
  
  textarea.disabled = !enabled;
  if (!enabled) {
    textarea.blur();
    textarea.classList.add('input-disabled');
    // Prevent any input events
    textarea.style.pointerEvents = 'none';
  } else {
    textarea.classList.remove('input-disabled');
    textarea.style.pointerEvents = 'auto';
    textarea.focus();
  }
}

// =============================================================================
// ANIMATION FUNCTIONS
// =============================================================================

/**
 * Animate text character by character
 * @param {string} text - Text to animate
 * @param {HTMLElement} element - Target element
 * @param {number} chunkSize - Characters to add per iteration
 * @param {number} delay - Delay between chunks
 * @param {function} onFinish - Callback when animation completes
 */
function animateText(text, element, chunkSize = 1, delay = 10, onFinish) {
  element.innerHTML = '';
  let idx = 0;
  
  function addChunk() {
    if (idx < text.length) {
      element.innerHTML += text.slice(idx, idx + chunkSize);
      idx += chunkSize;
      setTimeout(addChunk, delay);
    } else {
      safeCallback(onFinish);
    }
  }
  
  addChunk();
}

/**
 * Animate ASCII art banner
 * @param {string} asciiString - The ASCII art string
 * @param {string} targetId - The element id to render into
 * @param {function} onFinish - Callback after animation
 */
function animateAsciiArt(asciiString, targetId, onFinish) {
  const element = getElement(targetId);
  if (!element) return safeCallback(onFinish);
  
  animateText(asciiString, element, CONFIG.ASCII_CHUNK_SIZE, CONFIG.ASCII_DELAY, onFinish);
}

/**
 * Animate the profile info section
 * @param {function} onFinish - Callback after animation
 */
function animateProfileInfo(onFinish) {
  const profileInfo = getElement('profile-info');
  
  if (!profileInfo) return safeCallback(onFinish);
  
  // Simply show the profile info without character-by-character animation
  // since HTML content needs to be rendered properly
  profileInfo.style.display = 'block';
  
  // Get all text nodes and their content
  const textLines = [
    'Maksym Tkachenko',
    'Resume',
    '→ Download my resume',
    'GitHub', 
    '→ github/tkchmax',
    'LinkedIn',
    '→ linkedin.com/tkchmax'
  ];
  
  // Clear the content but keep the structure for the dynamically created elements
  const infoItems = profileInfo.querySelectorAll('.info-item');
  infoItems.forEach(item => {
    const textNodes = item.querySelectorAll('span, a');
    textNodes.forEach(node => {
      if (node.textContent.trim()) {
        node.textContent = '';
      }
    });
  });
  
  let lineIndex = 0;
  
  function typeNextLine() {
    if (lineIndex >= textLines.length) {
      // All typing is complete - call the completion callback
      onProfileAnimationComplete();
      safeCallback(onFinish);
      return;
    }
    
    const currentLine = textLines[lineIndex];
    let targetElement;
    
    // Find the appropriate element to type into for dynamically created elements
    switch (lineIndex) {
      case 0: // Name
        targetElement = profileInfo.querySelector('.name span');
        break;
      case 1: // Resume label
        targetElement = infoItems[1] && infoItems[1].querySelector('span');
        break;
      case 2: // Resume link
        targetElement = infoItems[1] && infoItems[1].querySelector('.link-text');
        break;
      case 3: // GitHub label
        targetElement = infoItems[2] && infoItems[2].querySelector('span');
        break;
      case 4: // GitHub link
        targetElement = infoItems[2] && infoItems[2].querySelector('.link-text');
        break;
      case 5: // LinkedIn label
        targetElement = infoItems[3] && infoItems[3].querySelector('span');
        break;
      case 6: // LinkedIn link
        targetElement = infoItems[3] && infoItems[3].querySelector('.link-text');
        break;
    }
    
    if (targetElement) {
      typeTextIntoElement(currentLine, targetElement, () => {
        lineIndex++;
        setTimeout(typeNextLine, 100); 
      });
    } else {
      lineIndex++;
      typeNextLine();
    }
  }
  
  // Start typing after a short delay
  setTimeout(typeNextLine, 150);
}

/**
 * Type text character by character into an element
 * @param {string} text - Text to type
 * @param {HTMLElement} element - Target element
 * @param {function} onFinish - Callback when done
 */
function typeTextIntoElement(text, element, onFinish) {
  let charIndex = 0;
  element.textContent = '';
  
  function typeNextChar() {
    if (charIndex < text.length) {
      element.textContent += text[charIndex];
      charIndex++;
      setTimeout(typeNextChar, 5); // Faster typing speed
    } else {
      safeCallback(onFinish);
    }
  }
  
  typeNextChar();
}

/**
 * Called when profile info animation is complete
 */
function onProfileAnimationComplete() {
  console.log('Profile animation complete, showing cat...');
  // Show the cat next to the profile info
  if (typeof window.showOnekoCat === 'function') {
    setTimeout(() => {
      window.showOnekoCat();
    }, 500); // Small delay after profile animation
  } else {
    console.log('showOnekoCat function not found');
  }
}

/**
 * Simulate enhanced command entry for manual user input
 * @param {string} enhancedCommand - The enhanced command to display
 * @param {string} actualCommand - The actual command to execute
 */
function simulateEnhancedCommandEntry(enhancedCommand, actualCommand) {
  if (!terminal || !before) return;
  
  // Create a new line element for the enhanced command
  const prevLine = document.createElement("div");
  prevLine.className = "terminal-line";
  prevLine.textContent = "[visitor]~$ ";
  terminal.insertBefore(prevLine, before);
  
  // Animate typing the enhanced command character by character
  let charIndex = 0;
  const typingInterval = setInterval(() => {
    if (charIndex < enhancedCommand.length) {
      prevLine.textContent = "[visitor]~$ " + enhancedCommand.slice(0, charIndex + 1);
      charIndex++;
    } else {
      clearInterval(typingInterval);
      // After typing animation, execute the actual command
      setTimeout(() => {
        if (typeof commander === 'function') {
          commander(actualCommand);
        }
      }, 150);
    }
  }, 5);
}

// Make the function globally accessible
window.simulateEnhancedCommandEntry = simulateEnhancedCommandEntry;

// =============================================================================
// COMMAND SIMULATION
// =============================================================================

/**
 * Simulate typing a single character
 * @param {HTMLElement} textarea - Input element
 * @param {HTMLElement} typer - Display element
 * @param {string} char - Character to type
 */
function simulateKeypress(textarea, typer, char) {
  textarea.value += char;
  typer.innerHTML = textarea.value;
  if (typeof updateTerminalText === 'function') {
    updateTerminalText(textarea, { key: char, keyCode: char.charCodeAt(0) });
  }
}

/**
 * Simulate pressing Enter key
 * @param {HTMLElement} textarea - Input element
 * @param {function} onFinish - Callback after command execution
 * @param {string} actualCommand - Optional: The actual command to execute (if different from textarea value)
 */
function simulateEnterKey(textarea, onFinish, actualCommand = null) {
  if (typeof updateTerminalText === 'function') {
    updateTerminalText(textarea, { key: 'Enter', keyCode: 13 });
  }
  
  setTimeout(() => {
    if (typeof enterKey === 'function') {
      if (actualCommand) {
        // Special handling for enhanced commands
        const displayCommand = textarea.value; // The enhanced command to display
        const executeCommand = actualCommand; // The actual command to execute
        
        // Manually create the terminal line with the enhanced command
        if (terminal && before) {
          const prevLine = document.createElement("div");
          prevLine.className = "terminal-line";
          prevLine.textContent = "[visitor]~$ " + displayCommand;
          terminal.insertBefore(prevLine, before);
        }
        
        // Add the enhanced command to history (for display purposes)
        if (displayCommand.trim()) {
          commands.push(displayCommand);
          git = commands.length;
        }
        
        // Clear the textarea and execute the actual command
        textarea.value = "";
        command.innerHTML = "";
        
        if (executeCommand.trim()) {
          commander(executeCommand.trim());
        }
        
      } else {
        // Normal execution
        enterKey({ keyCode: 13 });
      }
    }
    safeCallback(onFinish, CONFIG.OUTPUT_DELAY);
  }, CONFIG.COMMAND_DELAY);
}

/**
 * Simulate typing a command into the terminal, then execute it
 * @param {string} cmd - The command to type
 * @param {function} onFinish - Callback after command is executed
 * @param {string} actualCommand - Optional: The actual command to execute (if different from what's typed)
 */
function simulateTypingCommand(cmd, onFinish, actualCommand = null) {
  if (!textarea || !command) return safeCallback(onFinish);

  // Only auto-scroll if user hasn't manually scrolled during intro
  if (!window.userScrolledDuringIntro) {
    scrollToBottom();
  }
  
  // Ensure input stays disabled during simulation
  setTerminalInputEnabled(false);
  textarea.value = '';
  command.innerHTML = '';
  
  // Determine what command to type and what to execute
  const commandToExecute = actualCommand || cmd;
  
  // Check if this command has an enhanced version (only if actualCommand is not provided)
  const enhancedCommand = !actualCommand && ENHANCED_COMMANDS[cmd.toLowerCase().trim()];
  const finalCommandToType = enhancedCommand || cmd;
  
  let charIndex = 0;
  
  function typeNextChar() {
    if (charIndex < finalCommandToType.length) {
      simulateKeypress(textarea, command, finalCommandToType[charIndex]);
      charIndex++;
      setTimeout(typeNextChar, CONFIG.TYPING_SPEED);
    } else {
      // Use the enhanced simulateEnterKey with actualCommand parameter
      simulateEnterKey(textarea, onFinish, enhancedCommand ? commandToExecute : null);
    }
  }
  
  setTimeout(typeNextChar, 100);
}

// =============================================================================
// SEQUENCE MANAGEMENT
// =============================================================================

/**
 * Execute a sequence of commands with animations
 * @param {Array} commands - Array of command strings
 * @param {number} index - Current command index
 * @param {function} onComplete - Callback when all commands complete
 */
function executeCommandSequence(commandsArray, index = 0, onComplete) {
  if (index >= commandsArray.length) {
    return safeCallback(onComplete);
  }
  
  const cmd = commandsArray[index];
  
  simulateTypingCommand(cmd, () => {
    // Keep input disabled between commands
    setTerminalInputEnabled(false);
    setTimeout(() => {
      executeCommandSequence(commandsArray, index + 1, onComplete);
    }, CONFIG.OUTPUT_DELAY);
  });
}

/**
 * Run the complete intro sequence
 */
function runIntroSequence() {
  // Setup scroll detection before starting the intro
  setupScrollDetection();
  
  // Disable input at the start and keep it disabled throughout
  setTerminalInputEnabled(false);
  
  simulateTypingCommand('start', () => {
    setTerminalInputEnabled(false); // Ensure still disabled
    // After the start command creates the elements, animate them
    setTimeout(() => {
      animateAsciiArt(ASCII_ART, 'ascii-art', () => {
        setTerminalInputEnabled(false); // Ensure still disabled
        animateProfileInfo(() => {
          setTerminalInputEnabled(false); // Ensure still disabled
          setTimeout(() => {
            executeCommandSequence(['projects', 'experience', 'education', 'skills'], 0, () => {
            // executeCommandSequence(['projects'], 0, () => {
              // Add helpful message after all commands are executed
              if (terminal && before) {
                const helpMessage = document.createElement("div");
                helpMessage.className = "terminal-line";
                helpMessage.style.cssText = `
                  color: #7ae0ca;
                  margin: 1rem 0;
                  font-style: italic;
                  opacity: 0.8;
                `;
                helpMessage.innerHTML = "💡 Type <span style='color: #fff; font-weight: bold;'>help</span> to see all available commands";
                terminal.insertBefore(helpMessage, before);
              }
              
              // Only enable input after ALL animations and commands are complete
              setTimeout(() => {
                setTerminalInputEnabled(true);
                // Mark intro sequence as complete
                window.introSequenceComplete = true;
                
                // Final scroll to bottom only if user didn't scroll manually during intro
                if (!window.userScrolledDuringIntro) {
                  scrollToBottom();
                }
                
                // Reset scroll detection flag for future use (in case of page refresh scenarios)
                window.userScrolledDuringIntro = false;
              }, 200); // Small delay to ensure everything is finished
            });
          }, CONFIG.OUTPUT_DELAY);
        });
      });
    }, 0); // Wait for the start command DOM creation to complete
  });
}

/**
 * Initialize the terminal portfolio
 */
function initializePortfolio() {
  setTimeout(runIntroSequence, CONFIG.INITIAL_DELAY);
}

// Start the application when DOM is ready
window.addEventListener('DOMContentLoaded', initializePortfolio);

// =============================================================================
// MOBILE VIEWPORT STABILITY IMPROVEMENTS
// =============================================================================

/**
 * Improved mobile keyboard and viewport handling
 */
function setupMobileViewportStability() {
  // Detect if this is a mobile device
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
                   || (window.innerWidth <= 768 && 'ontouchstart' in window);
  
  if (!isMobile) return;
  
  // Store initial viewport height
  let initialViewportHeight = window.innerHeight;
  
  // Use Visual Viewport API if available for better keyboard detection
  if (window.visualViewport) {
    let isKeyboardOpen = false;
    
    window.visualViewport.addEventListener('resize', () => {
      const currentHeight = window.visualViewport.height;
      const heightDifference = window.innerHeight - currentHeight;
      
      // Keyboard is likely open if height difference is significant
      const keyboardOpenThreshold = 150;
      const newKeyboardState = heightDifference > keyboardOpenThreshold;
      
      if (newKeyboardState !== isKeyboardOpen) {
        isKeyboardOpen = newKeyboardState;
        document.body.classList.toggle('keyboard-open', isKeyboardOpen);
        
        // Prevent automatic scrolling when keyboard state changes
        if (isKeyboardOpen) {
          // Keyboard opened - disable auto scroll during intro
          if (!window.introSequenceComplete) {
            window.userScrolledDuringIntro = true;
          }
        }
      }
    });
  } else {
    // Fallback for browsers without Visual Viewport API
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const currentHeight = window.innerHeight;
        const heightDifference = initialViewportHeight - currentHeight;
        const isKeyboardOpen = heightDifference > 150;
        
        document.body.classList.toggle('keyboard-open', isKeyboardOpen);
        
        if (isKeyboardOpen && !window.introSequenceComplete) {
          window.userScrolledDuringIntro = true;
        }
      }, 150);
    });
  }
  
  // Prevent zoom on input focus for iOS
  const textareaElement = document.getElementById('texter');
  if (textareaElement && /iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    textareaElement.style.fontSize = '16px';
  }
}

// Initialize mobile viewport stability when DOM is ready
window.addEventListener('DOMContentLoaded', setupMobileViewportStability);