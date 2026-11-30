// Native anchors and disclosure elements work without JavaScript.
// Open an explicitly linked disclosure if future evidence links target its contents.
function revealHash() {
  let id;
  try { id = decodeURIComponent(location.hash.slice(1)); }
  catch { return; }
  if (!id) return;
  const target = document.getElementById(id);
  const disclosure = target?.closest('details');
  if (disclosure) disclosure.open = true;
}
window.addEventListener('hashchange', revealHash);
revealHash();
