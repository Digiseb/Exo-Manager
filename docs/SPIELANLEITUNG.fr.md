# Exo-Manager – Guide du jeu et documentation

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · **Français** · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Ce guide décrit comment jouer à Exo-Manager, quelles règles s'appliquent et comment l'interface est organisée.

![Image de titre : une colonie nocturne sur Kepler-442 b](../images/titelbild.jpg)

## 1. But du jeu

Tu diriges une colonie sur une planète étrangère. Face à la faim, au manque d'eau, au manque d'oxygène, au manque d'électricité, aux maladies et aux animaux sauvages, ta colonie grandit de tour en tour.

- **Campagne :** trois missions qui se débloquent l'une après l'autre.
  - **Atterrissage** (tutoriel) : objectif 60 habitants, brève introduction au terrain, aux gisements et aux raccordements.
  - **Élan :** objectif 75 habitants, départ avec des bâtiments préparés et une clôture.
  - **Persévérance :** objectif 90 habitants, grande colonie dans des conditions difficiles.
- **Jeu libre :** bac à sable sans objectif de mission. À partir de 100 habitants, l'objectif est considéré comme atteint, mais tu peux continuer à construire.
- **Multijoueur :** 2 à 4 joueurs sur une planète commune. Le nombre de tours dépend du mode de jeu (Rapide 8, Standard 16, Difficile 24) Ensuite, vous jouez ensemble et il n'y a pas de gagnant individuel.

Une mission est gagnée dès que la population cible est atteinte. Elle est perdue quand plus aucun habitant n'est en vie.

## 2. Écran de démarrage

L'écran de démarrage s'ouvre avec un petit "Bienvenue". Choisissez ensuite votre langue avec les boutons de langue (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Avec l'arabe et l'hébreu, l'interface s'affiche de droite à gauche. Si le navigateur ne signale aucune langue prise en charge, l'anglais est sélectionné par défaut.

Puis tu choisis l'une des trois options :

- **Nouvelle partie solo :** ouvre la préparation d'une nouvelle colonie. Tu y définis ton nom et le nom de la colonie, tu choisis une planète et un mode de jeu pour le jeu libre, puis tu lances la campagne ou le jeu libre. Sans compte, la connexion ou la création de compte apparaît d'abord.
- **Continuer une partie solo :** ouvre tes parties sauvegardées avec la sauvegarde automatique et jusqu'à 10 emplacements personnels par compte. Le jeu sauvegarde automatiquement après presque chaque action. Avec « Sauvegarder », tu crées un emplacement personnel. Sans compte, la connexion apparaît d'abord.
- **Mode multijoueur :** ouvre la page multijoueur. Tu y crées un salon ou tu le rejoins avec un code de salon. L'hôte choisit le mode de jeu à la création du salon. Sur le site publié, le multijoueur fonctionne sans ton propre serveur ; en local, tu as besoin de `node server.js`.

Informations complémentaires :

- **Comptes :** créer un compte ou se connecter avec un nom d'utilisateur et un code. Le code est affiché une seule fois et sert de mot de passe. Garde-le bien. Les comptes et les sauvegardes restent uniquement dans le navigateur (localStorage). Si tu supprimes les données du navigateur, ils sont perdus. Le multijoueur ne demande pas de compte.
- **Campagne :** liste des missions avec progression. Une mission n'est débloquée qu'après la victoire de la précédente.
- **Mode de jeu :** en jeu libre et en multijoueur, tu choisis Rapide, Standard ou Difficile. Le mode fixe les ressources de départ et la consommation, et en multijoueur aussi le nombre de tours ; la campagne a des valeurs fixes.
- **Guide sur la page d'accueil :** le bouton « Lire le guide du jeu » entre le choix de la langue et les trois options de jeu ouvre le guide dans la langue choisie sans lancer de partie.
- **Guide dans le jeu :** le bouton « Guide » en haut de l'en-tête ouvre le guide du jeu dans la langue choisie sans quitter la partie. Ferme-le avec « Fermer », `Échap` ou un clic à côté.
- **Langue :** l'écran de démarrage affiche 44 boutons de langue ; avec l'arabe et l'hébreu, l'interface s'affiche de droite à gauche. Pendant la partie, tu changes la langue en haut à droite. « Retour » ramène de chaque sous-fenêtre à l'écran de démarrage.

## 3. Les planètes

Chaque planète a son propre terrain, ses propres gisements et sa propre source d'eau.

| Planète | Atmosphère | Eau | Animaux | Particularités |
| --- | --- | --- | --- | --- |
| Kepler-442 b | mince, avec oxygène | glace | oui | les éoliennes fonctionnent, clôture nécessaire, gisements équilibrés |
| Gaia-7 | respirable | étangs | oui | pompes d'étang sur les cases d'étang, gisements un peu plus riches, moins de cratères |
| Erebus-9 | dense, sans oxygène | puits profonds | non | pompes à puits profond, nombreux cratères, riches gisements de minerai, pas de clôture nécessaire |
| Nyx-4 | aucune | glace | non | éoliennes bloquées, l'énergie vient uniquement de la base et des champs solaires, riches gisements de silicium, pas de clôture nécessaire |

Types de terrain : **roche**, **régolithe**, **sable**, **cratère** et, sur Gaia-7, **étang**. Les cratères sont toujours bloqués. Les gisements sont **minerai**, **silicium** et **glace** (seulement sur les planètes de glace). Chaque gisement ne peut être construit qu'une seule fois ; le nombre de gisements sur la carte est limité.

## 4. Commandes

- **Souris ou doigt :** dans la barre de construction, choisis une catégorie, clique ensuite sur une carte de construction, puis sur une case de la carte. Un clic sur un bâtiment existant ouvre les infos du bâtiment.
- **Annuler :** `Échap` ou un nouveau clic sur la même carte de construction.
- **Raccourcis :** `1` à `6` sélectionnent les cartes de construction de la catégorie ouverte. `N` lance le tour suivant.
- **Carte au clavier :** avec `Tab`, donne le focus à la carte, déplace le curseur avec les flèches, puis construis ou sélectionne la case avec `Entrée` ou `Espace`. Avec `M` ou le bouton « Aller à la carte », tu reviens à la carte depuis n'importe où.
- **Lecteur d'écran et focus :** `Tab` atteint tous les boutons, champs et la carte ; le premier focus est « Aller au contenu principal ». Des contours de focus visibles montrent la position actuelle. Les barres de progression, les messages d'état et la case sous le curseur de la carte sont étiquetés pour les lecteurs d'écran. Quand la carte reçoit le focus et à chaque déplacement du curseur, la case est lue par une annonce séparée. La planète et les catégories de construction se changent avec les flèches.
- **Mobile :** sur les écrans étroits, la barre de construction se trouve directement sous la carte ; le bilan et la barre latérale suivent en dessous. Les textes et les boutons sont plus grands pour une meilleure lisibilité et l'utilisation au doigt. Dans le tutoriel (mission Atterrissage), l'assistant du tutoriel se place sur les écrans étroits directement sous la carte, entre la carte et la barre de construction ; sur les grands écrans, il reste dans la barre latérale.
- Les raccourcis ne s'appliquent que pendant une partie en cours et pas pendant que tu tapes dans un champ de saisie.
- **Zoom de la carte et déplacement :** La carte mesure 22 × 18 cases ; à 100 %, vous voyez 16 × 12 cases et devez vous déplacer sur la carte. Utilisez la molette de la souris, un geste à deux doigts ou les touches `+` et `−` pour zoomer sur la carte et dézoomer (jusqu’à 300 %). Maintenez le bouton gauche, droit ou central de la souris (ou un doigt) enfoncé pour déplacer la vue, aussi à 100 %. Les boutons fléchés transparents en haut, en bas, à gauche et à droite du bord de la carte déplacent la carte d’une case chacun. Les boutons en bas à droite de la carte affichent le zoom et le ramènent à 100 % d’un clic (touche `0`).

## 5. Déroulement d'un tour

Un tour se déroule dans un ordre fixe dès que tu appuies sur « Tour suivant » ou que tu tapes `N` :

1. Les bâtiments produisent et consomment des matières premières, de l'énergie et de l'eau.
2. La nourriture et l'oxygène sont consommés ; les pénuries font baisser la satisfaction et la santé. Les médicaments ne sont consommés que lors des infections.
3. Des événements peuvent survenir (attaques d'animaux, infections, bonnes surprises).
4. Naissances et passage à l'âge adulte : les enfants deviennent adultes après 3 tours et fondent alors une famille.
5. Entretien : chaque bâtiment paie 1 métal tous les deux tours, en alternance : la moitié paie ce tour-ci, l'autre moitié au tour suivant. Sans métal, le bâtiment s'use et devient une ruine à 0 %.
6. Le tour augmente de un.

La **prévision** et l'**équilibre** à droite montrent ce qui va se passer avant le tour. La ligne d'indice sous la carte explique les erreurs et les conséquences.

## 6. Matières premières et affichages

**Modes de jeu (jeu libre et multijoueur) :** le mode met à l'échelle les ressources de départ et la consommation par personne. Le nombre de tours ne s'applique qu'en multijoueur ; en jeu libre, il n'y a pas de limite de tours. La campagne utilise des valeurs fixes.

| Mode | Tours (multijoueur) | Ressources de départ | Consommation par personne |
| --- | --- | --- | --- |
| Rapide | 8 | ×1,5 (270 O₂, 390 nourriture, 360 eau, 120 énergie, 90 métal, 12 semi-conducteurs) | ×1,0 |
| Standard | 16 | ×1,0 (180 O₂, 260 nourriture, 240 eau, 80 énergie, 60 métal, 8 semi-conducteurs) | ×0,6 |
| Difficile | 24 | ×0,8 (144 O₂, 208 nourriture, 192 eau, 64 énergie, 48 métal, 6 semi-conducteurs) | ×0,6 |

Le facteur des ressources de départ s'applique aussi aux médicaments, au minerai, au silicium et à la glace (Standard : 4 / 2 / 2 / 2). La consommation par personne concerne la nourriture, l'eau et l'oxygène et est arrondie à l'entier supérieur ; l'entretien des bâtiments et la consommation des habitats restent inchangés. La campagne utilise ×1,0.

- **O₂ (oxygène) :** chaque habitant respire 1 O₂ par tour (fois le facteur du mode), et chaque habitat a besoin de 1 O₂ en plus. Si le stock tombe à 0, un habitant meurt.
- **Nourriture :** les adultes mangent 2, les enfants 1 nourriture par tour (fois le facteur du mode). Une pénurie fait baisser la satisfaction et la santé.
- **Eau :** les adultes ont besoin de 2, les enfants de 1 eau par tour (fois le facteur du mode). L'eau n'atteint que les habitants de la base et des habitats raccordés. Chaque habitat a besoin de 1 eau, et les serres et cliniques consomment aussi de l'eau. Si l'eau ne suffit pas, on fournit d'abord les personnes, puis les logements, puis les serres et les cliniques.
- **Énergie :** la base fournit 20 énergie par tour. En cas de pénurie d'énergie, les installations travaillent à moitié puissance.
- **Médicaments et santé :** la clinique produit des médicaments et augmente la santé. Les médicaments protègent contre les infections.
- **Minerai, silicium, glace :** extraits dans les mines et dans l'extracteur de glace et transformés dans la fonderie, l'usine de semi-conducteurs et l'usine de traitement de l'eau.
- **Métal et semi-conducteurs :** matériaux de construction pour presque tous les bâtiments et pour les réparations.
- **Eaux usées et déchets :** les eaux usées viennent des personnes et des logements, les déchets des personnes et des installations en marche. Trop d'eaux usées augmentent le risque d'infection, trop de déchets font baisser l'hygiène.

## 7. Bâtiments

Les bâtiments se débloquent en jouant : au départ seul l'habitat à oxygène est disponible (plus les tuiles de raccordement). La première construction débloque les bâtiments suivants ; une ruine ne bloque rien. Habitat à oxygène → Habitat, Serre, Clôture de sécurité, Champ solaire, Usine de traitement de l'eau, Extracteur de glace/Pompe à puits profond/Pompe d'étang; Champ solaire → Éolienne; Habitat → Mine de minerai; Mine de minerai → Carrière de silicium, Fonderie; Carrière de silicium + Fonderie → Usine de semi-conducteurs; Habitat + Serre → Clinique et laboratoire; Usine de traitement de l'eau + Habitat → Station d'épuration; Serre + Usine de traitement de l'eau → Station de recyclage; Usine de semi-conducteurs + Clinique et laboratoire → Laboratoire de recherche.

Tous les bâtiments ont besoin d'un raccordement à la base, sauf la base elle-même. Les bâtiments directement à côté de la base ou d'un bâtiment raccordé sont raccordés automatiquement. Pour combler les lacunes, tu poses des **cases de raccordement** (2 métal). Une case de raccordement porte à la fois chemin, câble électrique et tuyau d'eau. Les bâtiments transmettent le raccordement. Les bâtiments ne sont jamais démolis ; à 0 % d'état, ce sont des ruines que l'on peut réparer.

Les valeurs s'appliquent par tour. « Pénurie » signifie pénurie d'énergie (moitié puissance).

| Bâtiment | Coût | Travailleurs | Effet | Consommation | Terrain |
| --- | --- | --- | --- | --- | --- |
| Habitat | 6 métal, 1 semi-conducteur | 0 | +15 énergie, +10 logement, +2 satisfaction | 1 O₂, 1 eau | roche, régolithe |
| Habitat à oxygène | 6 métal, 2 semi-conducteurs | 2 | +40 O₂ (pénurie : +20) | 6 énergie | roche |
| Serre | 5 métal, 1 semi-conducteur | 2 | +40 nourriture, +3 O₂ (pénurie : +20, +0) | 10 eau, 6 énergie | régolithe, sable |
| Clinique et laboratoire | 8 métal, 2 semi-conducteurs | 2 | +2 médicaments, +3 santé (pénurie : +0) | 4 eau, 4 énergie | roche, régolithe |
| Champ solaire | 4 métal, 2 semi-conducteurs | 1 | +25 énergie | – | sable, régolithe |
| Éolienne | 5 métal, 1 semi-conducteur | 1 | +20 énergie (seulement avec atmosphère) | – | roche, régolithe |
| Mine de minerai | 6 métal | 2 | +8 minerai (pénurie : +4) | 6 énergie | roche, régolithe avec minerai |
| Carrière de silicium | 6 métal | 2 | +3 silicium (pénurie : +2) | 6 énergie | sable, régolithe avec silicium |
| Extracteur de glace | 5 métal | 2 | +4 glace (pénurie : +2) | 6 énergie | roche, régolithe avec glace |
| Fonderie | 6 métal | 2 | jusqu'à 5 cycles : 4 minerai → 6 métal (pénurie : 2 minerai → 3 métal) | 6 énergie | roche, régolithe |
| Usine de semi-conducteurs | 8 métal | 2 | jusqu'à 5 cycles : 4 silicium → 1 semi-conducteur | 6 énergie | roche, régolithe |
| Usine de traitement de l'eau | 6 métal, 1 semi-conducteur | 2 | jusqu'à 5 cycles : +20 eau par cycle (pénurie : +10) ; glace : 2 glace par cycle ; planètes liquides : 1 cycle par pompe | 6 énergie | roche, régolithe |
| Pompe à puits profond | 5 métal | 2 | fournit 1 cycle d'eau brute pour une usine de traitement de l'eau | 6 énergie | roche, régolithe, sable (Erebus-9) |
| Pompe d'étang | 5 métal | 2 | fournit 1 cycle d'eau brute pour une usine de traitement de l'eau | 6 énergie | case d'étang seulement (Gaia-7) |
| Station d'épuration | 8 métal, 1 semi-conducteur | 2 | nettoie 120 eaux usées → 80 eau (pénurie : 60 → 40) | 6 énergie | roche |
| Station de recyclage | 8 métal, 1 semi-conducteur | 2 | nettoie 60 déchets → 2 métal (pénurie : 30 déchets → 0 métal) | 6 énergie | roche, régolithe |
| Raccordement | 2 métal | 0 | chemin, câble et tuyau sur une case | – | pas de cratère, pas d'étang |
| Clôture de sécurité | 4 métal | 0 | ferme la colonie avec cases de clôture, bâtiments et bord du terrain | – | case libre (pas de cratère, pas d'étang) ou bâtiment (même sur un étang) |

Entretien : chaque bâtiment opérationnel paie 1 métal tous les deux tours. Sans métal, l'usure augmente. La réparation coûte 1 métal par tranche entamée de 20 % d'état manquant, au maximum 5 métal.

### Règles de clôture

- Les cases de clôture se raccordent aux cases de clôture voisines et aux bâtiments.
- Une clôture sur un bâtiment et un bâtiment sur une case de clôture sont autorisés. Les deux comptent comme un mur.
- Une clôture qui se termine au bord du terrain est fermée à cet endroit.
- La colonie est en sécurité quand la base et tous les bâtiments se trouvent dans une zone fermée et qu'il reste du terrain libre à l'extérieur. Une seule clôture sur un coin ne ferme rien.
- Sur les planètes sans animaux (Erebus-9, Nyx-4), aucune clôture n'est nécessaire.

## 8. Population et travailleurs

- **Logement :** la base offre 50 places, chaque habitat +10. L'affichage montre l'occupation et l'hygiène. De 80 à 100 % de la capacité approvisionnée, le remplissage est considéré comme optimal et apporte de la satisfaction. Au-delà, il y a surpopulation, ce qui fait baisser la satisfaction, la santé et l'hygiène.
- **Eau et logement :** un habitat non raccordé ne compte pas comme approvisionné. Le besoin en eau des habitants dépend des personnes approvisionnées.
- **Enfants, âge et naissances :** les adultes vieillissent de 1 par tour et meurent de vieillesse après 30 tours (la population de départ est répartie également). Les naissances continuent même sans logement libre et causent la surpopulation : cela coûte de la satisfaction, de la santé et de l'hygiène. Une politique comme le Contrôle des naissances aide contre la surpopulation. Les enfants deviennent adultes après 3 tours.
- **Travailleurs :** chaque bâtiment a besoin de travailleurs (voir tableau). Si les adultes ne suffisent pas pour tous les postes, toutes les installations travaillent proportionnellement moins fort (efficacité = adultes ÷ postes). Les infos du bâtiment montrent le rendement réel et le pourcentage.
- **Déchets et hygiène :** les personnes et les installations en marche produisent des déchets. La station de recyclage les nettoie. Au-dessus de 100 déchets, l'hygiène baisse ; avec beaucoup de déchets, la santé baisse aussi.

## 9. Politique

Tu choisis une politique à tout moment. Elle s'applique immédiatement pour le tour suivant.

| Politique | Effet |
| --- | --- |
| Équilibré | Aucun avantage ni inconvénient |
| Approvisionnement | +2 nourriture, +2 eau, +1 O₂ par tour |
| Développement | +25 % minerai, silicium, glace, métal et semi-conducteurs (arrondi au supérieur) |
| Sécurité | +2 santé, attaques d'animaux 2 niveaux plus faibles, infections besoin de 1 médicament en moins (au moins 1) |
| Famille | +50 % progression des naissances, +1 satisfaction par tour |
| Séparation des sexes | −50 % progression des naissances, −2 satisfaction par tour (contrepartie de Famille) |
| Contrôle des naissances | −75 % de naissances · −3 satisfaction |
| Quarantaine | −55 % de rendement, −4 satisfaction ; ralentit les pandémies et raccourcit les épidémies |

## 10. Événements

Sur les planètes avec animaux, les animaux peuvent attaquer. Une clôture fermée les tient à l'écart. Les infections coûtent des médicaments et de la santé ; les cliniques et l'hygiène aident. Les missions ont des événements fixes à certains tours ; la prévision montre ce qui menace pendant le tour en cours.

De petites histoires peuvent frapper la colonie à tout moment : un accident du travail, un jeu dangereux, un meurtrier, un bâtiment qui explose ou une fuite d'oxygène. Certaines tuent des habitants. La politique Sécurité réduit le risque d'incidents et les gardes arrêtent un meurtrier. Une pandémie éclate sans vaccin et dure plusieurs tours. Sans isolement, elle tue des habitants à chaque tour. La politique Quarantaine ralentit la propagation, raccourcit l'épidémie et réduit les morts à une fraction – mais toutes les installations ne tournent alors qu'à 45 % de leur rendement (−55 % de productivité) et la satisfaction baisse de 4 par tour. Les naissances sont suspendues pendant une pandémie.

Un impact de comète obscurcit le ciel pendant 3 tours : les champs solaires ne produisent plus d'électricité et seules les éoliennes et les habitats alimentent encore la colonie (sur les planètes sans atmosphère, seuls la base et les habitats le font). Un tremblement de terre endommage de nombreux bâtiments d'un coup ; certains deviennent des ruines et doivent être réparés. La politique Sécurité réduit le risque des deux.

Les coups de chance sont des événements positifs, le pendant des incidents. Il y a au plus un coup de chance par tour, et jamais lors du même tour qu'un incident, une attaque d'animaux, une infection ou une pandémie. Un cargo de la Terre apporte de la nourriture, de l'eau et des bonbons – la satisfaction monte. Une bénédiction des récoltes apporte plus de nourriture. Une pluie de météores fournit du métal et des semi-conducteurs. Une vague de mariages fait monter la satisfaction et la progression des naissances. Un festival spontané fait monter la satisfaction et coûte un peu de nourriture. Une équipe médicale de la Terre apporte des médicaments et améliore la santé. Le panneau des menaces indique la probabilité dans sa propre entrée ; il n'y a pas de coup de chance dans le tutoriel.

## 11. Multijoueur

1. Ouvre le site publié <https://exo-manager.freebuff.site>. Le serveur multijoueur y est déjà inclus. En local, lance-le avec `node server.js` et ouvre le jeu via l'adresse du serveur (par ex. `http://localhost:3000`).
2. Sur l'écran de démarrage, sous « Multijoueur », saisis ton nom, choisis la planète, le nombre de joueurs (2–4) et le mode de jeu et appuie sur « Créer un salon ». Tu reçois un code de salon de 5 caractères.
3. Les autres joueurs rejoignent avec le code du salon.
4. L'hôte lance la partie.

Règles du multijoueur :

- Tout le monde joue sur la même planète. Chaque case et chaque gisement ne peut être utilisé que par un seul joueur. Les gisements ont un stock commun et sont exploités par tous les joueurs ensemble.
- Chaque joueur a sa propre base et sa propre partie. Chacun construit dans sa propre zone ; le serveur vérifie chaque action.
- **Échange :** propose des matières premières ou accepte une offre. Jusqu'à 5 offres ouvertes par joueur sont possibles. Les échanges équitables donnent +3 de satisfaction aux deux côtés ; les offres unilatérales coûtent 5 de satisfaction à leur auteur.
- **Tours :** quand tu as fini, appuie sur « Prêt pour le tour suivant ». Le tour commence dès que tout le monde est prêt. Un joueur qui n'envoie aucun signe de vie pendant plus de 15 secondes (par ex. parce que le navigateur est fermé) compte comme prêt et ne bloque pas le tour. Si tous les joueurs sont absents, aucun tour ne continue.
- Le nombre de tours dépend du mode de jeu : Rapide 8, Standard 16, Difficile 24. Après le dernier tour, les colonies sont évaluées ensemble ; il n'y a pas de gagnant individuel.
- Pas de compte nécessaire : le multijoueur retient ta place dans le navigateur. Après un rechargement (F5), tu reviens automatiquement dans le même salon et à ta place tant que la partie est en cours.
- **Lien de session :** dans le salon et pendant la partie, « Copier le lien de session » copie un lien qui contient le code du salon et ton accès personnel. Ouvre-le dans le même navigateur ou dans un autre (par ex. autre onglet ou autre appareil) pour continuer en tant que même joueur. L'accès se trouve dans le fragment d'URL après le `#` et n'est pas envoyé au serveur dans l'adresse ; le jeu l'envoie uniquement dans l'en-tête `Authorization` ou dans le corps de la requête. Ne partage pas le lien avec d'autres joueurs, sinon ils prendront ta place.

## 12. Sauvegarde et comptes

- Le jeu sauvegarde automatiquement dans le navigateur après chaque action.
- Avec « Sauvegarder », tu crées en plus une sauvegarde personnelle (jusqu'à 10).
- Les comptes sont liés localement au navigateur : nom d'utilisateur et code de 8 caractères (format `XXXX-XXXX`). Le code est traité comme un mot de passe et affiché une seule fois.
- Les salons et les parties multijoueur sont stockés sur le serveur (en local dans le dossier `data/`, sur le site dans la base de données D1) ; le navigateur ne retient que ta place et ta session.

## 13. Conseils pour le début

1. Construis d'abord un habitat pour plus de logement et de satisfaction.
2. Assure l'électricité (champ solaire ou éolienne) et une source d'eau avec une usine de traitement de l'eau.
3. Construis une serre pour la nourriture et un habitat à oxygène avant que les stocks ne deviennent critiques.
4. Relie les bâtiments en chaîne ou place-les directement côte à côte.
5. Garde du métal pour l'entretien et les réparations.
6. Sur les planètes avec animaux, construis une clôture fermée autour de la base et de tous les bâtiments avant les premières attaques d'animaux.
7. Vérifie la prévision et la ligne d'indice avant chaque tour.

## 14. Structure technique (pour les développeurs)

- `js/logic.js` contient les règles et les calculs et fonctionne aussi dans Node (pour le serveur et les tests).
- `js/render.js` dessine la carte. Les animations lentes passent par une minuterie au lieu de chaque image.
- `js/main.js` relie l'interface, l'entrée, la partie et le multijoueur.
- `server.js` n'utilise que les modules intégrés de Node (`http`, `fs`, `path`, `crypto`, `zlib`) et fournit des en-têtes de sécurité dont la Content Security Policy. Il est prévu pour le jeu local et les tests.
- `worker.js` apporte le même jeu et la même API multijoueur sur Freebuff Sites (Cloudflare Worker). Les salons y sont stockés dans la base D1 `DB`.
- Points de terminaison multijoueur : `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Les messages pour la mise à jour en direct passent par Server-Sent Events (flux), le jeton part dans l'en-tête `Authorization`.
- Emplacement des données multijoueur locales : `data/multiplayer.json` (modifiable via `EXO_DATA_DIR`).
- `scripts/build.js` regroupe les scripts de `js/` en `js/app.bundle.js`, sans dépendances. Les paquets de langue de `js/lang/` ne sont pas regroupés ; ils sont chargés un par un au démarrage et lors du changement de langue. Après chaque modification des scripts ou des textes, exécuter `node scripts/build.js`.
- Le guide dans le jeu et le bouton « Lire le guide du jeu » sur la page d'accueil (entre le choix de la langue et les options de jeu) chargent les fichiers Markdown de `docs/` (sur le site sous `/docs/`) ; un petit moteur de rendu dans `js/main.js` les transforme en HTML sûr.
- Versionnage : `VERSION`, `CHANGELOG.md` et étiquettes Git `vMAJOR.MINOR.PATCH` (voir README).

## 15. Licence

Exo-Manager – Copyright © 2026 Digiseb. Logiciel libre sous la GNU General Public License, version 3 (`GPL-3.0-only`). Voir [`LICENSE`](../LICENSE).
