const btn = document.getElementById('btn');
btn.addEventListener('click', function handleClick() {
  const initialText = 'Click me';

  btn.innerHTML = `<span style="background-color: salmon">Button clicked<span>`;
});
