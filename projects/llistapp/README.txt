LLISTAPP — LLOC WEB DE PRESENTACIÓ

CONTINGUT
- index.html: estructura i contingut del lloc web.
- styles.css: disseny visual i adaptació a mòbils.
- script.js: carrusel vertical, controls i menú mòbil.

COM OBRIR-LO
1. Descomprimeix la carpeta.
2. Obre index.html amb el navegador.
3. No cal instal·lar dependències ni configurar cap servidor.

COM AFEGIR LES CAPTURES DE L'APP
1. Crea una carpeta anomenada "captures" al mateix nivell que index.html.
2. Desa-hi quatre imatges amb aquests noms:
   - captura-1.png
   - captura-2.png
   - captura-3.png
   - captura-4.png
3. A index.html, localitza cadascun dels blocs:
   <div class="screenshot-placeholder"> ... </div>
4. Substitueix el contingut del bloc per:
   <img src="captures/captura-1.png" alt="Captura de LlistApp">
   Repeteix-ho amb el nom corresponent per a cada diapositiva.
5. Afegeix aquesta regla al final de styles.css:
   .screenshot-placeholder img {
       width: 100%;
       height: 100%;
       object-fit: contain;
       border-radius: 15px;
   }
   (Si substitueixes el placeholder completament per l'img, aplica la classe
   screenshot-image a la imatge i adapta la regla en conseqüència.)

PERSONALITZACIÓ
- El color blau principal es controla amb --blue a :root, dins styles.css.
- Els textos principals són a index.html.
- Els textos de cada captura i les seves descripcions són a script.js.

El lloc web és estàtic i no necessita Firebase ni cap backend.
