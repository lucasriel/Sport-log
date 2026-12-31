# Sport-Log

Web-App für eine Sport-Challenge mit Freunden: jede Woche eine halbe Stunde Sport, wer auslässt, zahlt in den Topf. Am Stichtag (19. Juni 2027) geht der Topf an die besten drei: 65 %, 25 % und 10 %.

App: https://lucasriel.github.io/Sport-log/

- **Woche**: Sport eintragen, Stand der Gruppe, auch vergangene Wochen
- **Rangliste**: wer am wenigsten Wochen ausgelassen hat, bei Gleichstand zählen die Minuten
- **Kasse**: Topf, abhaken wer schon überwiesen hat, Aufteilung nach Platz
- **Einstellungen**: Wochenziel und Betrag ab einer beliebigen Woche ändern, Zeitraum, Joker, PayPal-Pool

## Technik

Eine einzige `index.html` ohne Build und ohne eigenen Server. Jedes Handy speichert alle Daten der Gruppe und gleicht sie Ende-zu-Ende-verschlüsselt (AES-GCM) über freie MQTT-Server ab. Der Schlüssel steckt nur im Einladungslink. Im Repo liegen keine Daten der Gruppe.
