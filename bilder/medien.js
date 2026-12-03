/*
  Liste aller Fotos und Videos pro Türchen.
  Damit muss die Seite nicht raten, welche Dateien es gibt, und lädt viel schneller.
  Neues Foto? Datei in "bilder" legen und hier eintragen, z. B.  9: ["bilder/9.jpg"],
  Löschst du diese Datei, sucht die Seite wieder automatisch (langsamer).
*/
window.MEDIEN = {
  1:  [{ src: "bilder/1.mp4", poster: "bilder/1.poster.jpg" }],
  2:  [{ src: "bilder/2.mp4", poster: "bilder/2.poster.jpg" }],
  5:  ["bilder/5.jpg"],
  7:  ["bilder/7.jpg"],
  8:  ["bilder/8.jpg"],
  13: ["bilder/13.jpg"],
  16: ["bilder/16.jpg"],
  18: [{ src: "bilder/18.mp4", poster: "bilder/18.poster.jpg" }, "bilder/18-2.jpg"],
  22: ["bilder/22.jpg"],
};
