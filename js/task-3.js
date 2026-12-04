'use strict';

const textInput = document.querySelector('#name-input');
const nameOutput = document.querySelector('#name-output');

textInput.addEventListener('input', () => {
  const textValue = textInput.value.trim();

  if (textValue !== '') {
    nameOutput.textContent = textValue;
  } else {
    nameOutput.textContent = 'Anonymous';
  }
});
