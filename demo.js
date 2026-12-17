const button = document.querySelector('.demo-btn');
const scene = document.querySelector('#demo');
const statusText = scene.querySelector('.status span');
button.hidden = false;
button.addEventListener('click', () => {
  const updated = scene.classList.toggle('updated');
  statusText.textContent = updated ? statusText.dataset.after : statusText.dataset.before;
  button.querySelector('span').textContent = updated ? button.dataset.again : button.dataset.try;
});
