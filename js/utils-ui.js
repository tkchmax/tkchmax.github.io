/**
 * UI Utility functions for the terminal portfolio
 * Contains reusable functions for DOM manipulation and styling
 */

/**
 * Creates a styled container for various result types
 * @param {string} className - CSS class name for the container
 * @param {Object} styles - Additional styles to apply
 * @returns {HTMLElement} The styled container
 */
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
  
  // Add subtle hover effect for interactive containers
  if (className.includes('box')) {
    container.addEventListener('mouseenter', () => {
      container.style.border = '1px solid rgba(122, 224, 202, 0.6)';
      container.style.boxShadow = `
        0 12px 40px rgba(0, 0, 0, 0.5),
        0 4px 16px rgba(122, 224, 202, 0.2),
        inset 0 1px 0 rgba(122, 224, 202, 0.2)
      `;
      container.style.transform = 'translateY(-2px)';
    });
    
    container.addEventListener('mouseleave', () => {
      container.style.border = '1px solid rgba(122, 224, 202, 0.3)';
      container.style.boxShadow = `
        0 8px 32px rgba(0, 0, 0, 0.4),
        0 2px 8px rgba(122, 224, 202, 0.1),
        inset 0 1px 0 rgba(122, 224, 202, 0.1)
      `;
      container.style.transform = 'translateY(0)';
    });
  }
  
  return container;
}

// Make the function globally accessible so other JS files can use it
window.createResultContainer = createResultContainer;
