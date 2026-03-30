document.addEventListener('DOMContentLoaded', function () {
  const button = document.getElementById('actionBtn');
  const output = document.getElementById('output');

  button.addEventListener('click', function () {
    const now = new Date();
    output.textContent = 'Button clicked at ' + now.toLocaleTimeString();
  });
});