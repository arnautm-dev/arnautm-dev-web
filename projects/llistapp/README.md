# LLISTAPP — LLOC WEB DE PRESENTACIÓ

- [LLISTAPP — LLOC WEB DE PRESENTACIÓ](#llistapp--lloc-web-de-presentació)
  - [Pàgina principal](#pàgina-principal)
  - [Pàgina actualitzacions](#pàgina-actualitzacions)
    - [1. Descripció general](#1-descripció-general)
    - [2. Estructura de fitxers](#2-estructura-de-fitxers)
    - [3. Funcionament de la pàgina d'actualitzacions](#3-funcionament-de-la-pàgina-dactualitzacions)
      - [3.1. Registre de versions](#31-registre-de-versions)
      - [3.2. Generació de targetes](#32-generació-de-targetes)
      - [3.3. Format de les dates](#33-format-de-les-dates)
      - [3.4. Descàrrega dels APK](#34-descàrrega-dels-apk)
    - [4. Descàrrega directa de l'última versió](#4-descàrrega-directa-de-lúltima-versió)
    - [5. Validacions i gestió d'errors](#5-validacions-i-gestió-derrors)
      - [5.1. Validació dels fitxers](#51-validació-dels-fitxers)
      - [5.2. Validació de dates](#52-validació-de-dates)
      - [5.3. Absència de versions](#53-absència-de-versions)
      - [5.4. Visualització dels errors](#54-visualització-dels-errors)
    - [6. Com publicar una nova versió](#6-com-publicar-una-nova-versió)
    - [7. Disseny i accessibilitat](#7-disseny-i-accessibilitat)
    - [8. Limitacions del sistema](#8-limitacions-del-sistema)
    - [9. Manteniment](#9-manteniment)

## Pàgina principal
**CONTINGUT**
- index.html: estructura i contingut del lloc web.
- styles.css: disseny visual i adaptació a mòbils.
- script.js: carrusel vertical, controls i menú mòbil.

**PERSONALITZACIÓ**
- El color blau principal es controla amb --blue a :root, dins styles.css.
- Els textos principals són a index.html.
- Els textos de cada captura i les seves descripcions són a script.js.

El lloc web és estàtic i no necessita Firebase ni cap backend.

---
## Pàgina actualitzacions

Documentació del sistema de distribució i descàrrega de versions APK de **LlistApp per a Android**.

### 1. Descripció general

El sistema d'actualitzacions permet als usuaris consultar les versions disponibles de LlistApp i descarregar-ne els fitxers APK directament des del lloc web oficial.

La pàgina mostra les versions disponibles en forma de targetes, ordenades de més recent a més antiga.

El sistema està desenvolupat amb:
- **HTML5:** estructura de la pàgina.
- **CSS3:** disseny i adaptació a dispositius.
- **JavaScript:** gestió de versions, generació de targetes i descàrregues.
- **Netlify:** allotjament del lloc web i distribució dels fitxers APK.

No necessita cap servidor, base de dades ni servei extern per gestionar les versions.

### 2. Estructura de fitxers

La distribució segueix aquesta estructura:

```text
projects/
└── llistapp/
    ├── index.html
    ├── styles.css
    └── update/
        ├── index.html
        ├── llistapp-20261213.apk
        └── ...
```

- `index.html`: pàgina principal de presentació de LlistApp.
- `styles.css`: full d'estils compartit.
- `update/index.html`: pàgina de descàrrega i actualitzacions.
- `update/*.apk`: fitxers d'instal·lació de les diferents versions.

### 3. Funcionament de la pàgina d'actualitzacions

#### 3.1. Registre de versions

Les versions disponibles es defineixen manualment mitjançant un array JavaScript anomenat `releases`.

Exemple:

```javascript
const releases = [
    {
        version: "5.2.1",
        date: "2026-12-13",
        file: "llistapp-20261213.apk",
        description: "Primera versió de l'app."
    }
];
```

Cada element representa una versió i conté aquestes propietats:

| Propietat | Descripció |
|---|---|
| `version` | Número de versió que es mostra com a títol (per exemple, `5.2.4`). |
| `date` | Data de publicació de la versió (`YYYY-MM-DD`). |
| `file` | Nom exacte del fitxer APK. |
| `description` | Breu resum dels canvis de la versió. |

Les versions s'han d'afegir al principi de l'array. D'aquesta manera, la primera entrada sempre correspon a la versió més recent.

**Important:** l'ordre no es calcula automàticament a partir de les dates.

#### 3.2. Generació de targetes

JavaScript recorre l'array `releases` i genera una targeta per cada versió.

Cada targeta inclou:
- Icona de descàrrega.
- Indicador de versió més recent.
- Número de versió com a títol.
- Data de publicació.
- Descripció de l'actualització.
- Botó per descarregar l'APK.
- Nom del fitxer.

La versió situada a la primera posició mostra l'etiqueta `MÉS RECENT`. Les altres mostren `LLISTAPP`.

Les targetes es generen dinàmicament, de manera que no cal modificar manualment l'HTML quan s'afegeix una versió.

#### 3.3. Format de les dates

La funció `formatDate()` transforma les dates del format intern `YYYY-MM-DD` a un format llegible en català.

Exemple:

```text
2026-12-13 → 13 de desembre de 2026
```

La funció també comprova que la data tingui un format vàlid i que representi una data real.

#### 3.4. Descàrrega dels APK

Els fitxers es descarreguen des de la carpeta:

```text
/projects/llistapp/update/
```

La URL es construeix automàticament a partir del nom del fitxer:

```javascript
const fileUrl = `/projects/llistapp/update/${encodeURIComponent(release.file)}`;
```

El botó de descàrrega utilitza l'atribut HTML `download` per indicar al navegador que descarregui el fitxer amb el seu nom original.

Un cop descarregat, l'usuari pot obrir l'APK des del dispositiu Android per iniciar-ne la instal·lació.

La instal·lació o actualització no es realitza automàticament des del lloc web.

### 4. Descàrrega directa de l'última versió

El sistema incorpora un mode especial per descarregar directament l'APK més recent sense mostrar primer la pàgina d'actualitzacions.

S'activa mitjançant el paràmetre URL:

```text
?download=latest
```

Per exemple:

```text
https://arnautm-dev.netlify.app/projects/llistapp/update/?download=latest
```

El JavaScript detecta aquest paràmetre:

```javascript
const downloadMode =
    new URLSearchParams(window.location.search).get("download") === "latest";
```

Si està activat:
1. Es carreguen i validen les versions disponibles.
2. Es generen les targetes.
3. S'identifica la primera versió de l'array.
4. El navegador és redirigit directament al fitxer APK.

La redirecció es fa amb:

```javascript
window.location.replace(rendered[0].fileUrl);
```

Això permet utilitzar un enllaç permanent per distribuir sempre l'última versió sense haver de modificar-lo cada vegada que es publica una actualització.

**Ús recomanat:** enllaços de descàrrega de la pàgina principal, botons de descàrrega i altres canals de distribució.

### 5. Validacions i gestió d'errors

El sistema incorpora diverses comprovacions per evitar errors durant la càrrega de les versions.

#### 5.1. Validació dels fitxers

Només s'accepten noms de fitxer que compleixin aquest patró:

```regex
^[\w.-]+\.apk$
```

Això evita noms de fitxer amb caràcters no permesos o extensions diferents de `.apk`.

#### 5.2. Validació de dates

Les dates han de complir el format `YYYY-MM-DD` i correspondre a una data real.

Si alguna dada és incorrecta, es genera un error.

#### 5.3. Absència de versions

Si l'array `releases` està buit, es mostra el missatge:

```text
Encara no hi ha cap APK disponible.
```

#### 5.4. Visualització dels errors

Els errors es gestionen mitjançant un bloc `try/catch`.

En cas d'error:
- Es registra informació a la consola del navegador.
- Es mostra un missatge a la pàgina.
- Si s'estava intentant descarregar l'última versió, es mostra un missatge específic indicant que no hi ha cap APK disponible.

### 6. Com publicar una nova versió

El procés de publicació és manual.

Per publicar una actualització:

1. Genera el nou APK des d'Android Studio.
2. Copia el fitxer APK a `projects/llistapp/update/`.
3. Obre `projects/llistapp/update/index.html`.
4. Afegeix la nova versió a l'array `releases` (l'ordre visual i la descàrrega automàtica s'ordenen per data).
5. Indica el número de versió, la data de publicació, el nom exacte del fitxer i un resum dels canvis.
6. Desa els canvis.
7. Publica els fitxers al repositori perquè Netlify desplegui la nova versió.
8. Comprova que la pàgina mostri correctament l'actualització i que l'APK es pugui descarregar.

Exemple d'una nova publicació:

```javascript
const releases = [
    {
        version: "5.2.1",
        date: "2026-12-23",
        file: "llistapp-20261223.apk",
        description: "Millores de rendiment i correcció d'errors."
    },
    {
        version: "5.2.0",
        date: "2026-12-13",
        file: "llistapp-20261213.apk",
        description: "Primera versió de l'app."
    }
];
```

**No eliminis les versions anteriors** si vols mantenir-les disponibles per a descàrrega.

### 7. Disseny i accessibilitat

La pàgina comparteix el sistema visual amb el lloc web principal de LlistApp.

Característiques:
- Tipografia DM Sans.
- Disseny responsive.
- Targetes individuals per a cada versió.
- Indicació visual de la versió més recent.
- Enllaços de descàrrega directes.
- Missatges d'estat accessibles mitjançant `role="status"`.
- Textos en català.

Els estils específics de la pàgina estan definits dins del mateix HTML, mentre que els estils generals es troben a `../styles.css`.

### 8. Limitacions del sistema

El sistema actual té les limitacions següents:

- Les versions s'han d'afegir manualment.
- No hi ha una detecció automàtica de noves versions.
- No existeix un sistema de notificacions d'actualitzacions integrat a la pàgina.
- No es comprova automàticament la integritat dels APK.
- No es verifica la signatura digital dels fitxers des del lloc web.
- La descàrrega no implica la instal·lació automàtica de l'aplicació.
- La pàgina no consulta cap base de dades externa.

### 9. Manteniment

Per mantenir el sistema correctament:

- Mantén els noms dels APK únics i descriptius.
- Utilitza el format de data `YYYY-MM-DD`.
- Afegeix sempre les versions noves al principi de l'array.
- No modifiquis el nom d'un APK sense actualitzar també el registre.
- Conserva les versions anteriors si han de continuar disponibles.
- Comprova els enllaços després de cada desplegament.

---

**LlistApp** · Sistema de distribució d'actualitzacions per a Android.

Desenvolupat per [arnautm-dev](https://arnautm-dev.netlify.app).

Contacte: [arnautm-dev@proton.me](mailto:arnautm-dev@proton.me)