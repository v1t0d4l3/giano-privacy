# Giano — prototipo grafico responsive

Aprire index.html in un browser oppure servire la cartella con `python3 -m http.server 8000` e aprire http://localhost:8000.

- Bootstrap 5.3.3 via CDN con SRI; il layout del mockup usa CSS personalizzato e funziona anche senza CDN. Il menu, le FAQ e la privacy usano interazioni native/vanilla.
- index.html è la single page; `/#privacy` apre la modale accessibile, mentre `/privacy.html` resta autonoma e non richiede JavaScript. L'informativa è quella 0.9.4 del 29 dicembre 2026, copiata senza modifiche dalla Library; verificare che coincida con quella attualmente online prima del deploy, mantenendo valido anche l'eventuale vecchio percorso.
- Logo e screenshot sono gli asset forniti; gli screenshot sono convertiti in WebP.
- Questa è una bozza per approvazione grafica: i CTA sono già collegati alla scheda Google Play tramite il package ID it.vitodale.giano; la scheda pubblica va verificata al lancio, il prezzo non è presunto, la ripartizione delle funzioni Free/Premium va confermata e il contatto di supporto va inserito. Nessuna pubblicazione è stata effettuata.
- Per pubblicare, confermare i testi, aggiungere i metadati social, rimuovere noindex e verificare la versione finale con Lighthouse e test accessibilità. Conservare il percorso della privacy già comunicato a Google Play.

- Badge Google Play italiano originale PNG, salvato in locale senza modifiche: https://play.google.com/intl/en_us/badges/images/generic/it_badge_web_generic.png
