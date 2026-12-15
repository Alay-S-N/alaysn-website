function openLinkedProject() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches('details.project')) target.open = true;
}

openLinkedProject();
window.addEventListener('hashchange', openLinkedProject);
