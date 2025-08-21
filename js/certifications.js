/**
 * Certifications command handler using method-object pattern
 * Displays a simple list of certifications and courses
 */
class CertificationsRenderer {
  constructor() {
    this.terminal = document.getElementById("terminal");
    this.before = document.getElementById("before");
    this.certifications = [
      {
        name: 'Intro to Federated Learning - DeepLearning.AI (2025)',
        url: 'https://www.deeplearning.ai/short-courses/intro-to-federated-learning/'
      },
      {
        name: 'Supervised Machine Learning: Regression and Classification - DeepLearning.AI (2022)',
        url: 'https://www.coursera.org/learn/machine-learning?gad_source=1&gad_campaignid=22483915359&gbraid=0AAAAADdKX6aNqwNc9ESd0C24Z6RzfYi5-&gclid=Cj0KCQjwwZDFBhCpARIsAB95qO2NHi1J0iZcgCAjsLMjyassclVW7KcgHlzXVTDHYkmI-de_iRa_2H8aAhdzEALw_wcB#syllabus?utm_medium=sem&utm_source=gg&utm_campaign=b2c_emea_x_multi_ftcof_career-academy_cx_dr_bau_gg_pmax_gc_gb_en_m_hyb_25-04_x&campaignid=22490486852&adgroupid=&device=c&keyword=&matchtype=&network=x&devicemodel=&creativeid=&assetgroupid=6571531540&targetid=&extensionid=&placement='
      },
      {
        name: 'Neural Networks and Deep Learning - DeepLearning.AI (2022)',
        url: 'https://www.coursera.org/learn/neural-networks-deep-learning?utm_medium=sem&utm_source=gg&utm_campaign=b2c_emea_x_multi_ftcof_career-academy_cx_dr_bau_gg_pmax_gc_gb_en_m_hyb_25-04_x&campaignid=22490486852&adgroupid=&device=c&keyword=&matchtype=&network=x&devicemodel=&creativeid=&assetgroupid=6571531540&targetid=&extensionid=&placement=&gad_source=1&gad_campaignid=22483915359&gbraid=0AAAAADdKX6aNqwNc9ESd0C24Z6RzfYi5-&gclid=Cj0KCQjwwZDFBhCpARIsAB95qO225jr51LbTz4KV95bAfZrXb4soxyni0KKD808i_h-Z4E3LqtlY1zYaAtjOEALw_wcB'
      },
      {
        name: 'Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization - DeepLearning.AI (2021)',
        url: 'https://www.coursera.org/learn/deep-neural-network'
      }
    ];
  }

  createHeaderElement() {
    const headerDiv = document.createElement('div');
    headerDiv.className = 'terminal-line';
    
    const headerSpan = document.createElement('span');
    headerSpan.style.color = '#7ae0ca';
    headerSpan.style.fontWeight = 'bold';
    headerSpan.textContent = 'Certifications:';
    
    headerDiv.appendChild(headerSpan);
    return headerDiv;
  }

  createCertificationElement(certification) {
    const certDiv = document.createElement('div');
    certDiv.className = 'terminal-line';
    
    const bulletSpan = document.createElement('span');
    bulletSpan.style.color = '#e0e0e0';
    bulletSpan.style.marginLeft = '1rem';
    bulletSpan.textContent = '• ';
    
    const linkElement = document.createElement('a');
    linkElement.href = certification.url;
    linkElement.target = '_blank';
    linkElement.rel = 'noopener noreferrer';
    linkElement.style.color = '#2fbe7bff';
    linkElement.style.textDecoration = 'none';
    linkElement.textContent = certification.name;
    
    // Add hover effect
    linkElement.addEventListener('mouseenter', () => {
      linkElement.style.textDecoration = 'underline';
    });
    
    linkElement.addEventListener('mouseleave', () => {
      linkElement.style.textDecoration = 'none';
    });
    
    certDiv.appendChild(bulletSpan);
    certDiv.appendChild(linkElement);
    return certDiv;
  }

  renderHeader() {
    const headerElement = this.createHeaderElement();
    this.terminal.insertBefore(headerElement, this.before);
  }

  renderCertifications() {
    this.certifications.forEach((cert, index) => {
      const certElement = this.createCertificationElement(cert);
      this.terminal.insertBefore(certElement, this.before);
      
      // Add line break between items (but not after the last one)
      if (index < this.certifications.length - 1) {
        const lineBreak = document.createElement('div');
        lineBreak.className = 'terminal-line';
        lineBreak.style.lineHeight = '0.5';
        lineBreak.innerHTML = '&nbsp;'; // Non-breaking space to maintain line height
        this.terminal.insertBefore(lineBreak, this.before);
      }
    });
  }

  render() {
    // Add padding at the top
    const topPadding = document.createElement('div');
    topPadding.className = 'terminal-line';
    topPadding.style.lineHeight = '0.8';
    topPadding.innerHTML = '&nbsp;';
    this.terminal.insertBefore(topPadding, this.before);
    
    this.renderHeader();
    this.renderCertifications();
    scrollToBottom();
  }
}

function handleCertificationsCommand() {
  const renderer = new CertificationsRenderer();
  renderer.render();
}
