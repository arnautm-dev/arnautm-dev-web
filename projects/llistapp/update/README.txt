Afegir una actualització de LlistApp

1. Copia el nou fitxer .apk dins d'aquesta carpeta.
2. Afegeix una entrada al principi de releases.json amb:
   - date: data de publicació en format YYYY-MM-DD
   - file: nom exacte del fitxer .apk
   - notes: resum breu dels canvis
3. Desa i desplega els canvis. La primera entrada de releases.json es mostra
   com la més recent i /llup2 descarrega automàticament aquesta versió.

No cal modificar la configuració de Netlify quan es publica una versió nova.
