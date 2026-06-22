// script.js — Changeur de couleurs

document.addEventListener('DOMContentLoaded', function () {
  const colorBox = document.getElementById('color-box');
  const btn = document.getElementById('change-color-btn');

  // Génère un code couleur hexadécimal aléatoire
  function getRandomColor() {
    const hex = Math.floor(Math.random() * 0xFFFFFF)
      .toString(16)
      .padStart(6, '0');
    return '#' + hex;
  }

  // Au clic sur le bouton, change la couleur de la boîte
  btn.addEventListener('click', function () {
    const newColor = getRandomColor();
    colorBox.style.backgroundColor = newColor;
  });
});
