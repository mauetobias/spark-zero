// Fragen und Auswertung für die drei Formulare von Spark Zero.
// Diese Datei liegt zweimal: hier (Seite check.html) und im Repo zentrale unter web/functions/_fragen.js (Prüfung auf dem Server).
// Beide Fassungen müssen gleich sein. Bei Änderungen V erhöhen und die Datei kopieren.
// typ: wahl (eine Antwort), mehr (mehrere), text. p = Punkte je Antwort, max. 100 zusammen.
export const V = 1;

export const FORMULARE = {
  nachfolge: {
    titel: "Übergabe-Check",
    fragen: [
      { id: "branche", typ: "wahl", frage: "Was für ein Betrieb ist das?", o: [["spiel", "Spiele, Sammeln oder Hobby"], ["handel", "Ein anderer Laden"], ["werk", "Handwerk oder Werkstatt"], ["gastro", "Café, Bar oder Restaurant"], ["dienst", "Dienstleistung"], ["anders", "Etwas anderes"]] },
      { id: "leute", typ: "wahl", frage: "Wer arbeitet mit?", o: [["solo", "Nur ich"], ["klein", "Ein bis drei Leute"], ["mittel", "Vier bis zehn Leute"], ["gross", "Mehr als zehn"]] },
      { id: "wann", typ: "wahl", frage: "Wann willst du abgeben?", o: [["j1", "In den nächsten zwölf Monaten", 5], ["j3", "In ein bis drei Jahren", 15], ["j5", "In drei bis fünf Jahren", 15], ["spaeter", "Später", 10], ["offen", "Weiß ich noch nicht", 5]] },
      { id: "wer", typ: "wahl", frage: "Gibt es schon jemanden, der übernehmen könnte?", o: [["ja", "Ja, das ist fast klar", 10], ["idee", "Es gab Gespräche, aber nichts Festes", 5], ["nein", "Nein, niemanden", 0], ["versucht", "Ich habe gesucht und niemanden gefunden", 0]] },
      { id: "ohne", typ: "wahl", frage: "Du bist zwei Wochen weg. Was passiert mit dem Betrieb?", o: [["laeuft", "Der läuft normal weiter", 20], ["holprig", "Es geht, aber holprig", 10], ["zu", "Dann ist zu", 0]] },
      { id: "wissen", typ: "wahl", frage: "Wo stehen Abläufe, Lieferanten und Zugänge?", o: [["alles", "Alles ist aufgeschrieben", 20], ["teils", "Manches steht irgendwo", 10], ["kopf", "Das meiste ist in meinem Kopf", 0]] },
      { id: "leben", typ: "wahl", frage: "Kann eine Person gut vom Betrieb leben?", o: [["gut", "Ja, gut", 20], ["knapp", "Es reicht gerade so", 10], ["nein", "Eher nicht", 0], ["privat", "Möchte ich hier nicht sagen", 10]] },
      { id: "preis", typ: "wahl", frage: "Könnte der Kaufpreis über mehrere Jahre aus den Einnahmen bezahlt werden?", hilfe: "Junge Leute haben selten viel Geld auf einmal.", o: [["ja", "Ja, das wäre okay", 5], ["teils", "Zum Teil", 3], ["nein", "Nein, ich brauche es auf einmal", 0]] },
      { id: "zeigen", typ: "wahl", frage: "Würdest du jemand Jungen selbst einarbeiten?", o: [["lang", "Ja, auch über Monate", 10], ["kurz", "Ja, aber nur ein paar Wochen", 5], ["nein", "Eher nicht", 0]] },
      { id: "bremse", typ: "text", frei: true, frage: "Was hat dich bisher am meisten davon abgehalten?", hilfe: "Schreib einfach drauflos. Du kannst die Frage auch überspringen." },
      { id: "wert", typ: "wahl", frage: "Was wäre dir ein Übergabe-Check vor Ort wert?", hilfe: "Zwei Tage bei dir im Betrieb. Danach weißt du schriftlich, was für eine Übergabe noch fehlt und was zuerst dran ist. Das ist nur eine Frage, noch kein Angebot.", o: [["0", "Nur, wenn er nichts kostet"], ["500", "Bis 500 Euro"], ["1000", "Bis 1.000 Euro"], ["1500", "Bis 1.500 Euro"], ["mehr", "Auch mehr als 1.500 Euro"]] },
      { id: "monat", typ: "wahl", frage: "Und danach ein Tag Begleitung im Monat für 650 Euro?", hilfe: "Bis der Betrieb wirklich übergeben ist. Auch das ist nur eine Frage.", o: [["ja", "Das wäre es mir wert"], ["vielleicht", "Käme auf das Ergebnis vom Check an"], ["nein", "Nein"]] },
    ],
    extra: { id: "interesse", text: "Ich habe grundsätzlich Interesse an so einem Übergabe-Check. Das ist unverbindlich und keine Bestellung. Tobias darf mein Interesse ohne Namen in seinem Businessplan nennen." },
  },
  gruenden: {
    titel: "Kurz-Check",
    fragen: [
      { id: "stand", typ: "wahl", frage: "Wo steckst du gerade?", o: [["schule", "Schule ist gerade vorbei"], ["studium", "Im Studium"], ["job", "Im Job oder in der Ausbildung"], ["frei", "Gerade ohne Job"], ["selbst", "Schon selbstständig"]] },
      { id: "beweis", typ: "wahl", frage: "Was hast du schon mal selbst auf die Beine gestellt?", o: [["geld", "Etwas verkauft, und Fremde haben dafür bezahlt", 35], ["nutzen", "Etwas gebaut, das andere benutzen", 28], ["orga", "Etwas organisiert, zum Beispiel ein Event oder ein Team", 22], ["halb", "Angefangen, aber nicht fertig bekommen", 10], ["nichts", "Noch nichts", 0]] },
      { id: "erzaehl", typ: "text", frei: true, frage: "Erzähl kurz davon.", hilfe: "Zwei Sätze reichen. Ein Link ist super, falls es einen gibt." },
      { id: "richtung", typ: "wahl", frage: "Was reizt dich am meisten?", o: [["idee", "Ich habe eine eigene Idee"], ["laden", "Einen Laden übernehmen, der schon läuft"], ["offen", "Hauptsache etwas Eigenes, die Idee fehlt noch"]] },
      { id: "problem", typ: "text", frage: "Welches Problem kennst du besser als fast jeder andere?", hilfe: "Aus deinem Job, deinem Hobby oder deinem Alltag. Deine fertige Idee musst du mir nicht verraten.", p: 25 },
      { id: "dran", typ: "wahl", frage: "Etwas klappt dreimal nicht. Was hast du beim letzten Mal wirklich gemacht?", o: [["anders", "Einen anderen Weg gesucht, bis es ging", 20], ["hilfe", "Mir Hilfe geholt und weitergemacht", 20], ["pause", "Erst mal liegen gelassen", 8], ["auf", "Aufgehört, war wohl nichts", 0]] },
      { id: "koennen", typ: "mehr", frage: "Was kannst du richtig gut?", hilfe: "Such dir höchstens drei aus.", max: 3, o: [["verkaufen", "Verkaufen"], ["bauen", "Mit den Händen bauen"], ["technik", "Programmieren und Technik"], ["gestalten", "Gestalten"], ["content", "Videos und Social Media"], ["zahlen", "Zahlen"], ["leute", "Mit Leuten reden"]] },
      { id: "zeit", typ: "wahl", frage: "Wie viel Zeit hättest du pro Woche?", o: [["h5", "Bis fünf Stunden", 2], ["h15", "Fünf bis fünfzehn Stunden", 7], ["h30", "Mehr als fünfzehn Stunden", 10]] },
      { id: "geld", typ: "wahl", frage: "Am Anfang kommt kaum Geld rein. Wovon lebst du so lange?", hilfe: "Von mir gibt es kein Gehalt. Lieber wissen wir das beide vorher.", o: [["job", "Ich habe nebenher einen Job"], ["ruecklage", "Ich habe etwas gespart"], ["familie", "Meine Familie hilft mir"], ["alg", "Arbeitslosengeld"], ["offen", "Das weiß ich noch nicht"]] },
      { id: "chef", typ: "wahl", frage: "Wer trifft am Ende die Entscheidungen?", o: [["ich", "Ich, auch wenn es mal falsch ist", 10], ["zusammen", "Am liebsten zusammen", 6], ["andere", "Lieber jemand mit mehr Erfahrung", 0]] },
    ],
  },
  aufgabe: {
    titel: "Ergebnis abgeben",
    fragen: [
      { id: "spur", typ: "wahl", frage: "Welche Aufgabe hast du gemacht?", o: [["zehn", "Drei Leute, die 10 Euro zahlen würden"], ["problem", "Finde das Problem"]] },
      { id: "getan", typ: "text", frage: "Was hast du in den 72 Stunden gemacht?", hilfe: "Der Reihe nach, so wie es wirklich war." },
      { id: "stufe", typ: "wahl", frage: "Wie weit bist du gekommen?", o: [["geld", "Jemand hat wirklich bezahlt"], ["zusage", "Ich habe Zusagen schwarz auf weiß"], ["liste", "Leute haben sich eingetragen"], ["reden", "Ich habe mit Leuten gesprochen"], ["nichts", "Es hat nicht geklappt"]] },
      { id: "beleg", typ: "text", frei: true, frage: "Hast du einen Beleg oder ein Video?", hilfe: "Ein Link reicht. Bitte keine Namen oder Nummern von anderen Leuten." },
      { id: "gelernt", typ: "text", frage: "Was hast du dabei gelernt?", hilfe: "Auch wenn es schiefging. Das zählt genauso." },
    ],
  },
};

export const TEXT_MAX = 1500;

/** Prüft Antworten gegen die Fragen. Unbekanntes fällt weg. Gibt { antworten, fehlt } zurück. */
export function pruefe(art, roh) {
  const antworten = {}, fehlt = [];
  for (const f of FORMULARE[art].fragen) {
    const w = roh && Object.hasOwn(roh, f.id) ? roh[f.id] : undefined;
    if (f.typ === "text") {
      const t = typeof w === "string" ? w.trim().slice(0, TEXT_MAX) : "";
      if (t) antworten[f.id] = t; else if (!f.frei) fehlt.push(f.id);
    } else if (f.typ === "mehr") {
      const l = (Array.isArray(w) ? w : []).filter((x, i, a) => f.o.some((o) => o[0] === x) && a.indexOf(x) === i).slice(0, f.max);
      if (l.length) antworten[f.id] = l; else fehlt.push(f.id);
    } else if (f.o.some((o) => o[0] === w)) antworten[f.id] = w; else fehlt.push(f.id);
  }
  return { antworten, fehlt };
}

/** Punkte 0 bis 100. Bei der Aufgabe gibt es keine, die liest Tobias selbst. */
export function punkte(art, a) {
  if (art === "aufgabe") return null;
  let s = 0;
  for (const f of FORMULARE[art].fragen) {
    if (f.typ === "wahl") s += f.o.find((o) => o[0] === a[f.id])?.[2] || 0;
    // Freitext: nur ob jemand etwas Konkretes schreibt, nicht wie schön
    if (f.typ === "text" && f.p && a[f.id]) s += a[f.id].length >= 80 ? f.p : a[f.id].length >= 25 ? Math.round(f.p * 0.6) : Math.round(f.p * 0.2);
  }
  return Math.min(100, s);
}

export const stufe = (n) => (n >= 65 ? 2 : n >= 35 ? 1 : 0);

/** Antwort als Text für die Aufgabe in der Zentrale. */
export function lesbar(art, a) {
  return FORMULARE[art].fragen.filter((f) => a[f.id] !== undefined).map((f) => {
    const n = (k) => f.o.find((o) => o[0] === k)[1];
    return f.frage + "\n> " + (f.typ === "text" ? a[f.id].replace(/\n+/g, "\n> ") : f.typ === "mehr" ? a[f.id].map(n).join(", ") : n(a[f.id]));
  }).join("\n\n");
}
