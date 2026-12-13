# Rue Louis Hap 119A — Maquette 3D

Maquette 3D interactive de la transformation d'un atelier et d'un appartement en maison unifamiliale (Etterbeek).

- Rotation, zoom, coupe niveau par niveau, vue éclatée
- Clic sur une pièce, un mur, une baie ou la toiture : fiche de caractéristiques
- Bouton « Énergie » : données du rapport PEB et vue thermique
- Bouton « Techniques » : égouttage, eaux de pluie, ventilation, chauffage, eau, électricité, internet, détecteurs — par niveau, avec diamètres
- Prises, interrupteurs, spots et luminaires repérés par pictogrammes
- Bouton « Visite à pied » : marche à la première personne avec les flèches du clavier, maison meublée
- Bouton « Quartier » : 1 724 bâtiments voisins en 3D, relief et rues dans un rayon de 350 m, carte de situation dans Bruxelles
- Éditeur des réseaux : ajouter, déplacer, supprimer prises, spots, radiateurs ; tracer des conduits ; exporter et importer un fichier
- Bouton « Rendu réaliste » : textures photo (brique, tuiles, parquet, pierre bleue), ciel réel, ombres de contact, choix des finitions (sols, murs, cuisine), mobilier en vrais modèles 3D (canapés, table, chaises, meuble TV, plantes, suspension), lits garnis, poignées et chambranles de portes, points de vue cadrés pièce par pièce et export « Photo HD »
- Mode « Présentation » : visite automatique pièce par pièce, sans menus, avec nom et surface de chaque pièce ; s'ouvre directement en ajoutant `?presentation` à la fin du lien
- Galerie : six rendus d'intérieur générés par IA à partir des vues de la maquette
- Utilisable sur téléphone : menu compact, gestes tactiles, flèches à l'écran pour la visite
- Interface en français et en russe

Reconstituée d'après les plans du permis d'urbanisme (indice B) et les coupes de toiture. Document d'illustration : seuls les plans de l'architecte font foi.

Un seul fichier, `index.html`, sans étape de compilation.

Données du quartier : UrbIS 3D, photo aérienne 2024, UrbIS vectoriel et courbes de niveau — Paradigm, Région de Bruxelles-Capitale, licence CC-0 (édition de décembre 2026).

## Plusieurs adresses

La barre d'onglets en haut de la maquette liste les adresses du fichier `adresses.js` (une ligne par adresse : `id`, `nom`, `lieu`, `url`). Chaque adresse a sa propre page dans ce dossier. Ajouter `?seul` à la fin du lien masque les onglets, pour partager une seule adresse.

## Grand-Bigard 611 (Berchem-Sainte-Agathe)

Page `grand-bigard-611.html` : relevé 3D de l'état existant (entrepôt au rez, deux appartements, caves). Murs tracés d'après les plans du relevé Giraffe360 du 20/10/2026 et recalés sur le nuage de points ; hauteurs mesurées dans le nuage. Le nuage allégé est dans `media/gb611-n*.js`, chargé à la demande. Toiture, façades extérieures, escaliers et techniques ne sont pas relevés.

Textures, ciel et mobilier du rendu réaliste : Poly Haven, licence CC0 (`media/tex/`, `media/mob/`). Ombres de contact : et chargeur de modèles : extraits de three.js r128, licence MIT (`media/lib/`).
