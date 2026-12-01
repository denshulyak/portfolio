const folders = [...document.querySelectorAll('.folder')];

folders.forEach(folder => {
  folder.addEventListener('toggle', () => {
    if (folder.open) folders.filter(other => other !== folder).forEach(other => { other.open = false; });
  });
});

function openLinkedFolder() {
  const match = folders.find(folder => '#' + folder.id === location.hash);
  if (match) match.open = true;
}

window.addEventListener('hashchange', openLinkedFolder);
openLinkedFolder();
