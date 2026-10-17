## Vorhersage 3a

Wenn eine Klasse `implements Verzinsbar` schreibt, verspricht sie, alle Anforderungen des Interfaces zu 
erfüllen.

Wenn `jahresZins()` im Interface vorgeschrieben ist, die Klasse diese Methode aber nicht besitzt, 
meldet TypeScript einen Fehler. Die Klasse erfüllt den Vertrag dann nicht vollständig.

Man kann es mit einem Bauplan vergleichen: Wenn der Plan ein weißes, zweistöckiges Haus verlangt, 
reicht ein weißes Haus mit nur einem Stock nicht aus. Der Vertrag wurde nicht vollständig erfüllt.

TypeScript meldet den Fehler an der Klassendeklaration bzw. bei `implements Verzinsbar`, weil die 
vorgeschriebene Methode `jahresZins()` fehlt.

## Vorhersage 3b

Ein Objekt kann auch ohne `implements Verzinsbar` einer Variablen vom Typ `Verzinsbar` zugewiesen 
werden, wenn es die richtige Struktur besitzt.

TypeScript verwendet structural typing. Das bedeutet: Nicht die ausdrückliche Zuordnung ist 
entscheidend, sondern ob das Objekt alle verlangten Eigenschaften und Methoden besitzt.

Man kann es mit einem Produkt vergleichen: Auch wenn nicht ausdrücklich draufsteht, dass es zu einem 
bestimmten Vertrag gehört, kann es trotzdem akzeptiert werden, wenn es alle Anforderungen erfüllt.

## Hinweis

Die Vorhersagen und Erklärungen aus KM5-03 beantworten gleichzeitig auch Aufgabe 1 zur Interfaces-Folie:

- `implements Verzinsbar` verpflichtet die Klasse, alle geforderten Mitglieder umzusetzen.
- Ein Objekt ohne `implements` kann trotzdem akzeptiert werden, wenn seine Struktur zum Interface passt 
(`structural typing`).