const projects = [...document.querySelectorAll('.project')];

function openLinkedCase() {
  const project = projects.find(item => '#' + item.id === location.hash);
  if (project) project.open = true;
}

window.addEventListener('hashchange', openLinkedCase);
openLinkedCase();
