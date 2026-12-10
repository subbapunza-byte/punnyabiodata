const resumeTab = document.getElementById('resumeTab');
const biodataTab = document.getElementById('biodataTab');
const resumeView = document.getElementById('resumeView');
const biodataView = document.getElementById('biodataView');
const switchIndicator = document.getElementById('switchIndicator');
const downloadButton = document.getElementById('downloadButton');

function setView(view) {
  const showBiodata = view === 'biodata';
  resumeView.classList.toggle('hidden', showBiodata);
  biodataView.classList.toggle('hidden', !showBiodata);
  resumeTab.classList.toggle('active', !showBiodata);
  biodataTab.classList.toggle('active', showBiodata);
  switchIndicator.classList.toggle('to-bio', showBiodata);
  document.body.classList.toggle('biodata-mode', showBiodata);

  // Update the page title and hero introduction to match the selected view.
  document.getElementById('heroTitle').innerHTML = showBiodata
    ? 'A little about<br><em>who I am.</em>'
    : 'Curious mind.<br><em>Creative builder.</em>';
  document.getElementById('heroDescription').textContent = showBiodata
    ? 'A personal profile of my education, interests, skills and the things I enjoy learning.'
    : 'I’m Punnya Subba, a Computer Science Engineering student interested in AI, machine learning and building useful software experiences.';
}

resumeTab.addEventListener('click', () => setView('resume'));
biodataTab.addEventListener('click', () => setView('biodata'));
downloadButton.addEventListener('click', () => window.print());

// Keep the navigation links useful on smaller screens and after switching views.
document.querySelectorAll('.desktop-nav a').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
