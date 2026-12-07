# FloraDesk 🌿


J’ai créé FloraDesk pour mon projet à YouCode. L’idée est simple : aider une pépinière à suivre son stock de plantes et à consulter la météo de sa ville.

[Ouvrir la démo](https://abdenasserfarkli.github.io/FloraDesk-/)

## Comment j’ai travaillé

J’ai commencé par charger les plantes depuis un fichier JSON avec `fetch`. Pour chaque plante, je remplis un template HTML avec sa photo, son prix et sa quantité. Ensuite, j’ai ajouté la recherche, les filtres et le tri pour retrouver une plante plus vite.

J’utilise le même formulaire pour ajouter une plante ou modifier sa fiche. Quand je change le stock, les chiffres du tableau de bord se mettent à jour. Les changements restent en mémoire jusqu’au rechargement de la page.

Pour la météo, je récupère les coordonnées de la ville, puis je les envoie à Open-Meteo pour afficher la température, la pluie et le vent. J’ai fait le projet en HTML, CSS et JavaScript vanilla.

## Aperçu

![Accueil et tableau de bord du stock](docs/images/tableau-de-bord.webp)

![Météo de Nador](docs/images/meteo.webp)

![Filtres, tri et fiches des plantes avec les actions Modifier et Supprimer](docs/images/inventaire.webp)

<details>
<summary>Voir la recherche et les formulaires</summary>

![Recherche de Menthe Verte dans l’inventaire](docs/images/recherche.webp)

![Formulaire d’ajout d’une plante](docs/images/ajout.webp)

![Formulaire de modification rempli avec les données de la plante](docs/images/modification.webp)

</details>
[presentation](file:///C:/Users/dd/Downloads/FloraDesk%20%E2%80%94%20Soutenance%20YouCode.pdf)
