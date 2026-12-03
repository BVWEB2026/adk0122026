/*
  ============================================================
  INHALT DES ADVENTSKALENDERS
  Hier kannst du alle Texte ändern, ohne den Code anzufassen.
  ============================================================

  FOTOS: In den Ordner "bilder" legen und nach dem Türchen benennen.
    bilder/2.jpg            -> erstes Foto hinter Türchen 2
    bilder/2-2.jpg          -> zweites Foto hinter Türchen 2
    bilder/2-3.jpg          -> drittes ... (bis 2-6)
  (.jpg, .jpeg, .png oder .webp)
  Mehrere Fotos werden als Polaroid-Reihe zum Wischen gezeigt.
  Alle Fotos tauchen außerdem im Memory (Türchen 17) und im
  Rückblick (Türchen 24) auf.

  VIDEOS: genauso benennen, nur als .mp4 (z. B. bilder/18.mp4).

  SPRACHNACHRICHT (optional): audio/23.mp3 oder audio/23.m4a

  Felder pro Türchen:
    titel    Überschrift
    ort      Handschrift-Beschriftung unter den Fotos
    text     Haupttext
    icon     Emoji hinter der Tür, wenn es kein Foto gibt
    song     { titel: "...", link: "..." }
    rubbeln  Text zum Freirubbeln
    bingo    4 Felder zum Abhaken
    spiel    "memory" oder "rueckblick"
    spezial  "kakerlaken" (Zwischenstand der Kakerlaken-Jagd)

  Stellen mit  >>> ANPASSEN <<<  kurz checken.
*/

window.KALENDER = {
  name: "Marleen",
  von: "Bosse",
  jahr: 2026,

  // Brief, der beim ersten Öffnen der Seite erscheint
  intro: "Hey Marleen,\n\nich hatte dir ja versprochen, dir einen Adventskalender zu kaufen. Von China aus ist das aber leider ein bisschen schwierig.\n\nDeshalb hab ich mir was anderes ausgedacht.\n\nBosse",

  tueren: [
    {
      tag: 1,
      icon: "🤿",
      titel: "Tauchen in den Perhentians",
      ort: "Unter Wasser, Perhentians",
      // Foto: bilder/1.jpg (Tauchen)
      text: "Fangen wir ganz unten an.\n\nWasser so klar, dass man sich fragt, warum man überhaupt woanders hinfährt.",
    },
    {
      tag: 2,
      icon: "🌋",
      titel: "Mount Rinjani",
      ort: "Mount Rinjani, Lombok",
      // Foto/Video: bilder/2.jpg (Hiken am Rinjani)
      text: "Fangen wir mit dem Härtesten an.\n\nBeim Hochlaufen hat bestimmt keiner von uns gedacht, wie sehr sich das lohnt. Aber wir haben's durchgezogen.",
    },
    {
      tag: 3,
      icon: "🎧",
      titel: "Song des Tages",
      text: "Für die nächste Busfahrt.",
      song: { titel: "Vance Joy – Riptide", link: "https://www.youtube.com/results?search_query=Vance+Joy+Riptide" },
    },
    {
      tag: 4,
      icon: "💧",
      titel: "Tipp für Laos",
      text: "Falls du noch nicht da warst: die Kuang-Si-Wasserfälle bei Luang Prabang. Türkises Wasser, in dem man baden kann, und am Eingang gibt's eine Auffangstation für Bären.",
    },
    {
      tag: 5,
      icon: "💦",
      titel: "Wasserfall-Tag in Ubud",
      ort: "Ubud mit Sabrina & Linda",
      // Foto/Video: bilder/5.jpg (Wasserfälle mit Sabrina und Linda)
      text: "Du, Sabrina, Linda und ich an den Wasserfällen.\n\nEiner dieser Tage, die einfach gepasst haben.",
    },
    {
      tag: 6,
      icon: "🎅",
      titel: "Nikolaus!",
      text: "Heute musst du ein bisschen was tun. Rubbel frei:",
      rubbeln: "Gutschein für einen Banana Shake, sobald wir uns wiedersehen 🍌",
    },
    {
      tag: 7,
      icon: "🪳",
      titel: "Die Kakerlaken-Story",
      ort: "Das legendäre Abendessen",
      // Foto/Video: bilder/7.jpg (Abendessen mit der Kakerlaken-Story)
      text: "Das Abendessen, bei dem Sabrina die Kakerlaken-Story erzählt hat.\n\nIch muss immer noch lachen, wenn ich nur dran denke.\n\nPS: Hier im Kalender laufen übrigens auch manchmal welche übers Display. Fang sie.",
    },
    {
      tag: 8,
      icon: "🪁",
      titel: "Kiten in Kuta",
      ort: "Kuta, Lombok",
      // Foto/Video: bilder/8.jpg (zusammen kiten)
      text: "Zusammen aufs Board in Kuta.\n\nSah bestimmt nicht immer so elegant aus wie bei den Profis. Hat aber richtig Spaß gemacht.",
    },
    {
      tag: 9,
      icon: "🙋",
      titel: "Ivary.",
      // Foto: bilder/9.jpg
      text: "Mehr muss ich dazu nicht sagen. Du weißt Bescheid.",
    },
    {
      tag: 10,
      icon: "🍺",
      titel: "Prost!",
      text: "Heute gibt's wieder was zum Rubbeln:",
      rubbeln: "Gutschein für ein Bier auf mich, sobald wir uns wiedersehen 🍺",
    },
    {
      tag: 11,
      icon: "🎶",
      titel: "Song des Tages",
      text: "Für den nächsten Roller- oder Busausflug.",
      song: { titel: "Avicii – Wake Me Up", link: "https://www.youtube.com/results?search_query=Avicii+Wake+Me+Up" },
    },
    {
      tag: 12,
      icon: "🍻",
      titel: "Halbzeit!",
      text: "Noch 12 Türchen. Darauf noch eins:",
      rubbeln: "Gutschein für noch ein Bier auf mich, sobald wir uns wiedersehen 🍻",
    },
    {
      tag: 13,
      icon: "🌅",
      titel: "Nochmal Rinjani",
      ort: "Rinjani",
      // Foto/Video: bilder/13.jpg
      text: "Weil's einfach zu gut war.\n\nDer Ausblick da oben ist mir immer noch im Kopf.",
    },
    {
      tag: 14,
      icon: "☕",
      titel: "Kaffeepause",
      text: "Heute wieder was zum Rubbeln:",
      rubbeln: "Gutschein für einen Kaffee auf mich, sobald wir uns wiedersehen ☕",
    },
    {
      tag: 15,
      icon: "🌇",
      titel: "Noch ein Tipp für Laos",
      text: "Zum Sonnenuntergang auf den Mount Phousi in Luang Prabang. Ein paar hundert Stufen, aber oben hast du die ganze Stadt und den Mekong vor dir.",
    },
    {
      tag: 16,
      icon: "🛕",
      titel: "Sünden abgelegt",
      ort: "Tempel in Ubud",
      // Foto/Video: bilder/16.jpg (Sünden ablegen im Tempel)
      text: "Im Tempel in Ubud haben wir unsere Sünden abgelegt.\n\nIch hoffe, du hast seitdem fleißig neue gesammelt.",
    },
    {
      tag: 17,
      icon: "🧠",
      titel: "Reise-Memory",
      spiel: "memory",
      text: "Heute ein kleines Spiel. Finde die Paare, alles Fotos von unserer Reise.",
    },
    {
      tag: 18,
      icon: "🎤",
      titel: "Gili Air",
      ort: "Gili Air",
      // Foto/Video: bilder/18.jpg oder 18.mp4 (Singen mit den Locals)
      text: "Erst stehst du da, komplett lost: „We're going to an ATM.“\n\nUnd am Ende sitzen wir mit den Locals zusammen und singen.",
    },
    {
      tag: 19,
      icon: "🧞",
      titel: "Ein Wunsch frei",
      text: "Heute wird's mächtig. Rubbel frei:",
      rubbeln: "Gutschein: Du hast einen Wunsch bei mir frei.\n(Gilt nicht für Geld, Weltfrieden oder mehr Wünsche.)",
    },
    {
      tag: 20,
      icon: "🍦",
      titel: "Gutschein",
      rubbeln: "Gutschein für ein Eis auf mich, sobald wir uns wiedersehen 🍦",
    },
    {
      tag: 21,
      icon: "🎁",
      titel: "Song des Tages",
      text: "Ab jetzt ist offiziell Weihnachtsmusik erlaubt.",
      song: { titel: "Mariah Carey – All I Want for Christmas Is You", link: "https://www.youtube.com/results?search_query=All+I+Want+for+Christmas+Is+You" },
    },
    {
      tag: 22,
      icon: "🤪",
      titel: "Kein Kommentar",
      ort: "Marleen, 2026",
      // Foto: bilder/22.jpg (das komische Foto)
      text: "Ich hab lange überlegt, ob ich dieses Foto reinpacke.\n\nNatürlich hab ich's reingepackt.",
    },
    {
      tag: 23,
      icon: "⏳",
      titel: "Nur noch einmal schlafen",
      text: "Morgen ist das letzte Türchen. Ich hab mir was Besonderes überlegt.",
    },
    {
      tag: 24,
      icon: "⭐",
      titel: "Frohe Weihnachten, Marleen!",
      spiel: "rueckblick",
      // >>> ANPASSEN <<<  optional noch ein eigenes Foto: bilder/24.jpg
      text: "Danke für die gute Zeit unterwegs. Rinjani, Ubud, die Perhentians, Gili Air, das Kiten, Ivary und Sabrinas Kakerlaken-Story. Ich denk echt oft dran.\n\nHab schöne Feiertage in Laos!\n\nBosse",
    },
  ],
};
