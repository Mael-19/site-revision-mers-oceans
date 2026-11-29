# 🌊 Mers et Océans au cœur de la mondialisation — Site de révision

Site de révision ludique pour le **Thème 1 de géographie de Terminale** : « Mers et océans : au cœur de la mondialisation ».

## Contenu

- **📜 Fiche de révision complète** : mondialisation, maritimisation, RTM, ressources, flux, seuils stratégiques, ZEE et droit de la mer, France maritime
- **🧩 Étude de cas du détroit de Malacca** avec le croquis corrigé et sa légende organisée intégrés en images
- **🧠 Carte mentale du thème** intégrée en image
- **🌐 Croquis bilan du monde** avec sa légende (entraînement type bac)
- **🃏 33 cartes mémoire** retournables, filtrables, avec suivi de maîtrise
- **🎯 3 quiz** : mondialisation (10 q), mers et océans (12 q), détroit de Malacca (12 q)
- **🎮 3 jeux d'association** : seuils stratégiques, notions, grands ports
- **⚓ Barre d'XP** avec grades marins (Moussaillon → Amiral des océans), progression sauvegardée dans le navigateur
- **Design océan responsive** (mobile, tablette, ordinateur)

## Lancer le site

Site 100 % statique (HTML/CSS/JS, aucune dépendance) :

- En ligne : il suffit d'activer GitHub Pages (voir ci-dessous)
- En local : ouvrir `index.html` dans un navigateur, ou `python3 -m http.server`

## Activer GitHub Pages

1. Ouvrir le dépôt → **Settings** (⚙️ en haut)
2. Menu de gauche → **Pages**
3. Dans **Source**, choisir **Deploy from a branch**
4. **Branch** : sélectionner `main` et `/ (root)`, puis **Save**
5. Attendre 1 à 2 minutes : le site est disponible sur
   `https://mael-19.github.io/site-revision-mers-oceans/`

## Structure

```
index.html              Page unique (fiche, cartes, quiz, jeux)
assets/css/style.css    Design océan responsive
assets/js/data.js       Contenu pédagogique (cartes, quiz, jeux)
assets/js/app.js        Navigation, XP, logique des activités
assets/img/             Croquis corrigé, carte mentale, carte du monde, légende
```
