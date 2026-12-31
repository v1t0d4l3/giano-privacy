# Giano — sito statico GitHub Pages

Il sito descrive le funzionalità di Giano Free e Premium. Pubblicare le novità del widget in corrispondenza della sua distribuzione. Il link all'app Google Play e il prezzo di 3,99 € per l'Italia sono confermati.

- index.html è la single page; `/#privacy` apre la modale accessibile, mentre `/privacy.html` resta autonoma e non richiede JavaScript. L'informativa pubblicata è stata verificata identica a quella del pacchetto e non è stata modificata.
- La nuova dashboard usa lo screenshot 1000063189.png, convertito in WebP lossless. I contatori 18 e 4 sono dati dimostrativi, visualizzati in HTML/CSS senza cambiare i pixel originali. Le altre schermate restano quelle già presenti.
- Il widget è descritto senza screenshot, da aggiungere quando disponibile una cattura reale.
- Bootstrap 5.3.3 via CDN con SRI; CSS personalizzato, JS vanilla e FAQ native. Badge Google Play italiano originale PNG, salvato in locale: https://play.google.com/intl/en_us/badges/images/generic/it_badge_web_generic.png
- Deploy da branch GitHub Pages / root; .nojekyll presente e robots index, follow invariato rispetto al sito online.
- Per provare in locale: `python3 -m http.server 8000`, quindi http://localhost:8000. Prima del deploy verificare i viewport mobile/desktop e le funzioni su un dispositivo Android.
