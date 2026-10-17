# Vorhersagen

## 1a

Bei `const c = a;` gibt es 2 Variablen und 1 Konto-Objekt.

`c === a` ist `true`, weil beide Variablen auf dasselbe Objekt verweisen.

## 1b

Nach `a.einzahlen(100)` ist der Kontostand über `c` ebenfalls 600.

Grund: `a` und `c` verweisen auf dasselbe Konto-Objekt. Wird der Zustand über `a` verändert, sieht `c` 
denselben veränderten Zustand.
