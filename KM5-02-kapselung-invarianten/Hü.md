# Vorhersagen

## 2a

Wenn kontostand public ist, kann man von außen direkt schreiben:

k.kontostand = -1;

deno check meldet dabei keinen Fehler. Zur Laufzeit wird der Kontostand tatsächlich auf -1 gesetzt, 
wenn keine zusätzliche Prüfung vorhanden ist.

Wenn kontostand private ist, darf man von außen nicht direkt darauf zugreifen. deno check meldet 
deshalb einen Fehler.

private schützt also den Zugriff auf das Feld. Es verhindert aber nicht automatisch ungültige Werte
innerhalb der Klasse. Dafür braucht man zusätzliche Prüfungen, zum Beispiel mit throw.

Bei `private` meldet TypeScript beim Zugriff von außen einen Fehler. Zur Laufzeit bietet `private` aber keinen echten Schutz wie `#feld`, weil `private` hauptsächlich eine TypeScript-Prüfung ist.

## 2b

Wenn im Konstruktor geprüft wird, ob der Startwert gültig ist, und bei einem negativen Wert ein throw 
ausgeführt wird, dann wird die Objekterzeugung abgebrochen.

Bei zum Beispiel:

new Konto(-5);

entsteht deshalb kein fertiges und auch kein halbfertiges Objekt.

Der Konstruktor bricht sofort mit einer Exception ab. Dadurch wird verhindert, dass ein Objekt mit 
einem ungültigen Zustand entstehen kann.

Das ist das Prinzip Fail-Fast: Ein ungültiger Zustand wird sofort erkannt und die Ausführung wird an 
dieser Stelle abgebrochen.

## Invarianten

1. Der Kontostand darf niemals negativ sein.
2. Die IBAN darf nicht leer sein.
