/**
 * Help command handler
 * Displays available commands and their descriptions
 */
function handleHelpCommand() {
  const helpList = [
    { cmd: 'start', desc: 'Start the terminal portfolio' },
    { cmd: 'oneko', desc: 'Summon the oneko cat companion' },
    { cmd: 'oneko off', desc: 'Put the oneko cat to sleep' },
    { cmd: 'projects', desc: 'Show featured projects' },
    { cmd: 'education', desc: 'Show education timeline' },
    { cmd: 'experience', desc: 'Show professional experience timeline' },
    { cmd: 'skills', desc: 'Command has been removed' },
    { cmd: 'certifications', desc: 'Show certifications' },
    // { cmd: 'aboutme', desc: 'Show about me info' },
    { cmd: 'clear or cls', desc: 'Clear the terminal output' },
  ];

  // Create the help container with responsive styles
  const helpContainer = createResultContainer('help-result', {
    display: 'flex',
    flexDirection: 'column',
    padding: 'clamp(1rem, 2vw + 1vh, 2.5rem) clamp(0.75rem, 1.5vw + 0.5vh, 2rem)',
    fontSize: 'clamp(0.9rem, 1vw + 0.3vh, 1.1rem)',
    maxWidth: '95vw',
    minWidth: '300px',
    boxSizing: 'border-box',
    overflow: 'visible'
  });

  // Create the title element
  const titleElement = createHelpTitle();
  
  // Create the commands table
  const tableElement = createHelpTable(helpList);
  
  // Append elements to container
  helpContainer.appendChild(titleElement);
  helpContainer.appendChild(tableElement);
    
  const terminal = document.getElementById("terminal");
  const before = document.getElementById("before");
  terminal.insertBefore(helpContainer, before);
  scrollToBottom();
}

/**
 * Creates the help section title element
 * @returns {HTMLElement} The styled title element
 */
function createHelpTitle() {
  const titleElement = document.createElement('div');
  titleElement.textContent = 'Available Commands';
  
  // Apply responsive styles
  Object.assign(titleElement.style, {
    fontSize: 'clamp(1.1rem, 2vw + 0.5vh, 1.5rem)',
    color: '#7ae0ca',
    fontWeight: 'bold',
    marginBottom: 'clamp(0.75rem, 1.5vw + 0.5vh, 1.25rem)',
    textAlign: 'left',
    lineHeight: '1.2'
  });
  
  return titleElement;
}

/**
 * Creates the help commands table
 * @param {Array} helpList - Array of command objects
 * @returns {HTMLElement} The styled table element
 */
function createHelpTable(helpList) {
  const tableElement = document.createElement('table');
  
  // Apply responsive table styles
  Object.assign(tableElement.style, {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: 'clamp(0.85rem, 1vw + 0.2vh, 1rem)',
    lineHeight: '1.4'
  });
  
  // Create table rows
  helpList.forEach(item => {
    const row = createHelpTableRow(item);
    tableElement.appendChild(row);
  });
  
  return tableElement;
}

/**
 * Creates a table row for a help command
 * @param {Object} item - Command object with cmd and desc properties
 * @returns {HTMLElement} The styled table row
 */
function createHelpTableRow(item) {
  const row = document.createElement('tr');
  
  // Create command cell
  const cmdCell = document.createElement('td');
  cmdCell.textContent = item.cmd;
  Object.assign(cmdCell.style, {
    padding: 'clamp(0.2rem, 0.5vw + 0.1vh, 0.4rem) clamp(0.5rem, 1vw + 0.2vh, 1.2rem) clamp(0.2rem, 0.5vw + 0.1vh, 0.4rem) 0',
    fontFamily: 'monospace',
    color: '#7ae0ca',
    whiteSpace: 'nowrap',
    fontWeight: 'bold',
    verticalAlign: 'top',
    width: 'fit-content',
    minWidth: 'clamp(8rem, 15vw, 12rem)'
  });
  
  // Create description cell
  const descCell = document.createElement('td');
  descCell.textContent = item.desc;
  Object.assign(descCell.style, {
    padding: 'clamp(0.2rem, 0.5vw + 0.1vh, 0.4rem) 0',
    color: '#e0e0e0',
    verticalAlign: 'top',
    wordWrap: 'break-word',
    lineHeight: '1.3'
  });
  
  row.appendChild(cmdCell);
  row.appendChild(descCell);
  
  return row;
}
