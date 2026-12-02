# Changelog

[Português](change-log.md) | [English](change-log.en.md) | [Español](change-log.es.md) | [Deutsch](change-log.de.md) | [Français](change-log.fr.md) | [Italiano](change-log.it.md) | [العربية](change-log.ar.md)

---

## [1.102.0] - 2026-12-02

### Ajouté

- **Statut dans la liste :** dans Événements, le statut d'une course se change dans la liste même, sans ouvrir le formulaire.

### Modifié

- **Blessure ou maladie :** la raison Blessure, pour une course sans résultat, inclut désormais la maladie.

---

## [1.101.0] - 2026-11-29

### Ajouté

- **Prévisions météo :** dans les deux semaines avant une course avec un lieu, la page de l'événement affiche le temps prévu pour le jour : ciel, température, pluie et vent. Pour un parkrun, à 9 h.
- **Conditions de course :** la page d'une course déjà courue, avec un lieu, affiche le temps qu'il faisait ce jour-là : ciel, température, pluie, vent et point de rosée. Avec un fichier d'activité, sur les heures de la course et au lieu du départ. Aussi pour les courses anciennes. Pour un parkrun sans fichier, à 9 h.
- **Température dans l'analyse :** dans Saison par saison, à quel point tu as couru au-dessus ou en dessous de ta forme du moment selon la température, par tranches de 5 °C, le gel à part.

### Modifié

- **Saisonnalité :** chaque mois montre à quel point tu as couru au-dessus ou en dessous de ta forme du moment, et non l'indice moyen. Une bonne année n'embellit plus les mois où elle est tombée.

---

## [1.100.0] - 2026-11-26

### Modifié

- **Souhaits déjà au calendrier :** ceux déjà prévus ou courus passent dans une liste à part, estompée, avec leur date ou leur année. En haut ne reste que ce qui manque.

### Corrigé

- **Une course, une identité :** lier un événement ou un souhait au catalogue ne crée plus une deuxième copie de la même course. Une ancre marquée sur l'événement apparaît désormais aussi sur le souhait.

---

## [1.99.0] - 2026-11-20

### Ajouté

- **Résultats de Berlin-Timing :** les courses chronométrées par Berlin-Timing sont désormais importables. Le lien de la page de la course suffit : la date de l'événement choisit l'édition. Les triathlons, les relais et les classements par équipes sont exclus.

---

## [1.98.1] - 2026-11-20

### Corrigé

- **Flèche de la liste « Antérieures » :** elle ne touche plus le bord arrondi du bouton.

---

## [1.98.0] - 2026-11-18

### Ajouté

- **Italien :** l'application est désormais disponible en italien, e-mails et rappels compris. Choisis-le dans les Paramètres.

---

## [1.97.0] - 2026-11-18

### Ajouté

- **Courses ancres dans la liste des événements :** elles portent un ⚓ après leur nom.

### Modifié

- **Filtre d'année plus court :** Événements, Objectifs et Analyse affichent la saison en cours, les suivantes et la dernière passée. Les plus anciennes passent dans une liste « Antérieures ».

---

## [1.96.1] - 2026-11-18

### Corrigé

- **Liens de résultats Pacer et STGK :** un événement avec l'un de ces liens s'enregistre désormais, au lieu d'afficher une erreur.

---

## [1.96.0] - 2026-11-16

### Modifié

- **« Ce parcours », plus clair :** les allures portent /km et ne se confondent plus avec des temps. Avant une course, les éditions passées montrent aussi le temps réalisé et l'objectif dit de quelle allure il vient. Chaque date ouvre cette édition.

---

## [1.95.1] - 2026-11-15

### Corrigé

- **Supprimer un compte dans l’Admin :** si les fichiers du compte ne peuvent pas être supprimés, l’avertissement indique qu’ils peuvent rester, au lieu de les compter comme supprimés.

---

## [1.95.0] - 2026-11-15

### Ajouté

- **Dernière visite :** le tableau des comptes de l’Admin indique quand chaque compte a utilisé l’app pour la dernière fois, avec la date et l’heure au survol.

---

## [1.94.0] - 2026-11-15

### Corrigé

- **Souhaits :** marquer une course du catalogue avec le cœur, ou remettre un événement dans la bucket list, échouait toujours. Cela fonctionne de nouveau, tout comme l’enregistrement de la note d’un souhait.
- **Résultats Davengo :** le lien de l’édition suffit pour trouver ton résultat, quelle que soit la distance courue. Un lien vers une autre distance de la même édition fonctionne aussi.

---

## [1.93.0] - 2026-11-15

### Ajouté

- **Courses sur le graphique du poids :** chaque course terminée pendant la période enregistrée apparaît comme une ligne verte, avec son nom au toucher.

### Corrigé

- **Actions des listes sur mobile :** dans les listes d’événements et de planification, les actions sont regroupées sous un seul bouton (⋯) qui les ouvre avec leur nom. La course tient de nouveau sur la ligne.
- **Pages plus larges que l’écran :** les événements, la planification et la confidentialité ne glissent plus sur le côté sur mobile. Le pied de page gagne des marges.

---

## [1.92.0] - 2026-11-04

### Corrigé

- **GPX de Garmin :** la fréquence cardiaque est désormais lue, dans le résumé et pour chaque kilomètre.

---

## [1.91.0] - 2026-10-30

### Corrigé

- **Rappels et changement d'heure :** ils arrivent le bon jour à la bonne heure, même si l'heure change avant la course.

---

## [1.90.0] - 2026-10-19

### Ajouté

- **Notes dans le suivi du poids :** marque un jour d’une courte note (reprise, pause, alimentation), avec ou sans poids. Elle apparaît comme un drapeau sur le graphique.

---

## [1.89.0] - 2026-10-12

### Ajouté

- **Site officiel de la course :** un lien dans les listes d'événements et d'envies et sur la page de l'événement. Pour les parkruns, il ouvre la page de l'événement.

### Modifié

- **Listes plus compactes :** dans les événements, la planification et la découverte, le lieu et l'allure passent sous le nom et le temps, et les actions restent visibles.

### Corrigé

- **Adresses du catalogue :** l'administration ajoute `https://` s'il manque et refuse les adresses invalides.
- **Parkruns près de chez toi :** mesurés depuis ton parkrun habituel, ou depuis le rayon choisi dans la recherche.

---

## [1.88.0] - 2026-10-12

### Modifié

- **La même navigation dans toutes les sections :** les onglets d'Admin utilisent désormais le même contrôle que les Paramètres et les vues. Les filtres restent des pastilles séparées, pour distinguer ce qui change la vue de ce qui filtre la liste. Chaque section a un titre fixe et une ligne qui dit à quoi elle sert.
- **Voir les données partagées avec toi :** on choisit la personne une fois, dans le menu du compte (tes initiales, au bout de l'en-tête), et le choix tient dans Événements, Analyse, Objectifs et Planification. Une bande sous le menu dit à qui sont les données et ramène aux tiennes. Pendant ce temps, le menu n'affiche que les sections que cette personne partage, et ouvrir une autre page ramène à tes données. La déconnexion est aussi passée dans ce menu, et l'onglet Compte a quitté les Paramètres.

---

## [1.87.0] - 2026-10-06

### Ajouté

- **Résultats de Pacer :** le semi-marathon de Cardiff est passé sur cette plateforme et redevient importable. La place suit le chronomètre sur lequel la course classe, départ ou puce.
- **Fichiers FIT :** les fichiers d'activité peuvent désormais être importés en FIT, le format dans lequel les montres enregistrent. Il garde l'altitude, la fréquence cardiaque et la distance que les exports GPX et TCX perdent parfois.

### Corrigé

- **Plus de dénivelé inventé sur les courses plates :** l'altitude qui fluctue d'une seconde à l'autre, comme celle du GPS, totalisait des centaines de mètres jamais gravis. Le profil du parcours reste affiché, désormais sans total, et la note à côté explique pourquoi.

---

## [1.86.0] - 2026-10-01

### Corrigé

- **Les parkruns ne demandent plus de tirage au sort ni de délais :** la page de l’événement proposait de noter le tirage, les dates d’inscription et le prix, qu’un parkrun n’a pas, et ce formulaire ne s’ouvre plus pour eux.

---

## [1.85.0] - 2026-09-27

### Ajouté

- **Suivi du poids :** un nouvel outil pour noter ton poids chaque jour, avec un graphique dans le temps et l’évolution sur les 7 et 30 derniers jours. La liste des relevés reste repliée en dessous. Il ne garde que le poids et le jour, n’est jamais partagé, fait partie de la sauvegarde et est supprimé avec le compte.

---

## [1.84.0] - 2026-09-27

### Ajouté

- **Outils :** une nouvelle entrée du menu pour de petites aides à la préparation de la saison, indépendantes du reste de l’app.
- **Calculateur d’allure :** donne deux valeurs parmi distance, temps et allure et il calcule la troisième, avec des raccourcis pour les distances choisies dans les réglages, et distances et allures en km ou en miles.

---

## [1.83.0] - 2026-09-27

### Modifié

- **Un menu compact sur les petits écrans :** sur un téléphone la navigation tient sur une ligne, avec la section en cours et un bouton qui ouvre les autres, au lieu d'occuper trois lignes au-dessus de chaque page.

---

## [1.82.0] - 2026-09-25

### Modifié

- **Planification, à la place de Bucket List :** une saison est le chemin vers chaque course ancre, avec les courses qui la préparent sur une ligne, le temps entre elles, et l'espace entre deux qui ouvre le catalogue sur ces dates.
- **Marquer et planifier sans formulaires :** un cœur dans le catalogue marque une course comme souhait, et le bouton calendrier la met dans la saison à la date publiée par le catalogue.
- **Un souhait est un marqueur :** plus de nom, de lieu ni de distance propres, qui sont ceux de la course, et il ne garde que ta note.
- **Le tirage et les échéances vivent sur la course :** hors du chemin de tous, là où ils comptent, sur les courses ancres dont l'inscription se dispute.
- **La carte des souhaits lit le lieu de la course :** une course marquée dans le catalogue conserve désormais les coordonnées que le catalogue publie, et la carte montre ce que la course sait plutôt que ce que le souhait avait copié.
- **L'app apprend où sont les courses du catalogue :** chaque nuit elle en situe jusqu'à trois cents, à partir de la ville et du pays publiés par les sources. Deux tiers du catalogue n'avaient pas de coordonnées, et sans elles une course manque à la carte et à une recherche par rayon.
- **Les souhaits suivent l'ordre où ils arrivent :** chacun donne la date de sa prochaine édition, dès que l'organisateur la publie et que la collecte la rapporte, ou le mois où la course a lieu d'habitude, et la liste suit cet ordre plutôt que l'alphabet.
- **Une inscription peut exister avant le calendrier :** un tirage déposé un an à l'avance, ou une course manquée que tu retenteras la saison suivante, apparaît dans la planification de cette saison et s'ouvre pour ses échéances, sans date fixée.
- **Une action de ligne a la même forme partout :** le catalogue et la liste des parkruns cessent de mêler liens, emojis et boutons colorés, et reprennent les icônes étiquetées qu'Événements utilise depuis toujours. Le panneau de partage est passé dans les souhaits, qui sont ce qui se partage.

---

## [1.81.0] - 2026-09-18

### Ajouté

- **Redemander plus tard :** dans la liste des courses en attente d'une nouvelle saison, les courses cochées peuvent être reportées d'une semaine, d'un mois ou de trois mois, pour atteindre celles que tu n'as pas lues sans dix pages.
- **Le total est le total :** le nombre en haut de cette liste est désormais celui des courses réellement en attente, compté sur le serveur, au lieu de grossir à chaque « Afficher plus ».

---

## [1.80.0] - 2026-09-18

### Corrigé

- **Annuler un retrait groupé de courses fonctionne à nouveau :** la raison était écrite à null au lieu d'être supprimée, et les règles refusaient toute l'écriture.

---

## [1.79.0] - 2026-09-18

### Corrigé

- **Les parkruns quittent le calendrier des courses annuelles :** les calendriers allemands les listaient comme des événements avec date et inscription, à côté du même lieu dans le catalogue parkrun de l'app. Les courses annuelles nommées « park run », comme le Brescia Park Run, restent.

---

## [1.78.0] - 2026-09-18

### Corrigé

- **La collecte quotidienne a le temps de finir :** sa dernière étape, la liste des doublons possibles, risquait d'être coupée quand la source du jour était volumineuse.

---

## [1.77.0] - 2026-09-18

### Corrigé

- **« Afficher plus » sait maintenant quand s'arrêter :** dans la liste des courses confirmées sans édition à venir, le bouton répétait la dernière page sans fin et le total en haut grossissait avec elle. Les courses partageant une date ne sont plus sautées non plus.

---

## [1.76.0] - 2026-09-18

### Modifié

- **Aussi pour les courses venues de kilometerliebe.de :** leur lien devient le site de l'organisateur, comme sur les deux autres plateformes. 267 courses, réparties sur quelques nuits.

---

## [1.75.0] - 2026-09-18

### Modifié

- **La liste des doublons dit pourquoi elle demande :** quand les deux courses pointent vers la même page de l'organisateur, la liste l'affiche sous la paire.

---

## [1.74.0] - 2026-09-18

### Ajouté

- **Courses en double avec le même site :** la liste des doublons possibles rapproche désormais deux courses qui pointent vers la même page de l'organisateur, même si chaque calendrier les a classées dans un village différent.

---

## [1.73.0] - 2026-09-18

### Ajouté

- **Le site de l'organisateur aussi sur les nouvelles courses :** chaque nuit l'app lit jusqu'à cent pages de calendrier et remplace le lien de la plateforme par le site de la course.

---

## [1.72.0] - 2026-09-18

### Corrigé

- **Ce qui est décidé dans le catalogue survit à la collecte :** le site de l'organisateur, la raison du retrait d'une course et le « c'est bien une course » étaient effacés la nuit suivante.

---

## [1.71.0] - 2026-09-18

### Modifié

- **Le lien d'une course est désormais le site de l'organisateur :** jusqu'ici c'était la page du calendrier où la course avait été trouvée, ce qui imposait un second clic pour atteindre le bon site. La page d'origine est conservée à part.

---

## [1.70.0] - 2026-09-17

### Ajouté

- **Dire « ce sont des courses » et ne plus les revoir :** dans la liste de ce qui se lit comme un autre sport, celles qui sont vraiment des courses sont marquées comme telles et en sortent. Avec une annulation, si le oui est allé trop vite.

---

## [1.69.0] - 2026-09-17

### Ajouté

- **Résultats STGK :** les courses chronométrées par STGK, dans le nord de l'Allemagne, importent désormais ton résultat automatiquement. Colle le lien des résultats de l'épreuve et l'application trouve le bon classement parmi les distances du jour.

---

## [1.68.0] - 2026-09-17

### Ajouté

- **Lister ce qui ne se lit pas comme une course :** dans l'administration, un bouton cherche triathlons, marches et compagnie par le nom, pour trancher d'un coup. Une course avec une marche à côté reste hors de la liste, parce que c'est une course.

---

## [1.67.0] - 2026-09-17

### Ajouté

- **Sortir plusieurs courses du catalogue d'un coup :** on choisit les lignes, on donne une raison, et elles sortent toutes. Avec un bouton pour annuler tout le passage, s'il est allé trop loin.

---

## [1.66.0] - 2026-09-17

### Corrigé

- **Sortir une course du catalogue ne demande que la raison :** plus de distances, plus de source, et plus besoin de prétendre que quelqu'un l'a vérifiée. Un triathlon lu comme une course n'a pas de distance qui vaille d'être inventée.

---

## [1.65.0] - 2026-09-17

### Ajouté

- **Importer un résultat parkrun depuis la page imprimée :** parkrun n'autorise pas la recherche automatique, mais permet d'imprimer les résultats en PDF. Ouvre ce fichier dans l'éditeur de résultat et l'application y prend ton temps, ta place et la taille du peloton. Les deux versions de la page, compacte et détaillée, sont lues. Le fichier est lu sur ton appareil et n'est envoyé nulle part.

### Corrigé

- **Un nom abrégé ne correspond plus à la mauvaise personne :** quand quelqu'un ne donne pas son nom de famille, les résultats affichent « Jonas S ». L'application traitait cette initiale comme un fragment de texte quelconque, ce qui la faisait correspondre à presque n'importe quel nom. Elle doit désormais en être le début.

---

## [1.64.0] - 2026-09-17

### Ajouté

- **Importer ton résultat depuis le PDF officiel :** là où le chronométreur publie le classement mais bloque la recherche, comme MaxFunSports, télécharge le PDF et ouvre-le dans l'éditeur de résultat. L'application te trouve dans le tableau et remplit le temps et la place. Le fichier est lu sur ton appareil et n'est envoyé nulle part.

---

## [1.63.0] - 2026-09-17

### Corrigé

- **Corriger un résultat à la main n'est plus masqué :** le bouton de nouvelle recherche recouvrait le crayon d'édition. Ils sont désormais côte à côte.
- **Enregistrer un résultat ne mène plus dans le vide :** le raccourci chronomètre menait à une page qui n'existe plus, et une course déjà courue n'offrait le formulaire qu'une fois marquée terminée.

### Modifié

- **La recherche automatique sur MaxFunSports est désactivée :** le site bloque toute lecture automatisée. Le temps s'enregistre à la main.

---

## [1.62.0] - 2026-09-14

### Ajouté

- **Le calendrier d'un deuxième chronométreur :** la découverte lit désormais 32 courses en Rhénanie, chacune avec le site de la course elle-même, et toutes aboutissent à une plateforme de résultats que l'app importe. Reste désactivé tant que vous ne l'activez pas.

---

## [1.61.0] - 2026-09-14

### Modifié

- **Marquer une inscription comme faite demande maintenant le tarif :** seulement si le catalogue n'en a aucun, et jamais en bloquant. Aucun calendrier ne publie les tarifs, donc celui qui a payé est la seule source. La monnaie devient une liste, pour qu'un tarif ne se perde pas sur trois lettres.

---

## [1.60.0] - 2026-09-14

### Corrigé

- **Le classement officiel n’est plus recalculé :** lorsqu’une épreuve RaceResult écrivait sa colonne de place au général `GesPl.p`, l’import ne la reconnaissait pas et reclassait le peloton en triant les temps. Le chiffre tombait proche mais faux, sans rien pour le signaler.
- **Une page qui ne fait qu’intégrer RaceResult est désormais reconnue :** l’adresse que copie un coureur ne porte aucun fragment, et l’import la refusait. La page est maintenant lue, et l’épreuve vient de l’intégration elle-même.

---

## [1.59.0] - 2026-09-14

### Ajouté

- **Une course célèbre désormais ce qu'elle a changé :** à l'enregistrement d'un résultat, un panneau avec des confettis annonce un nouveau record personnel, un objectif de l'année atteint, un objectif de performance, une première sur une distance, un record de parcours et les chiffres ronds, au lieu du simple avis de résultat enregistré. Ce que la course a marqué reste sur sa page pour toujours, même une fois battu, et qui préfère moins de mouvement n'a pas de confettis.

### Modifié

- **Le record personnel se lit sur le temps, pas sur l'allure arrondie :** deux courses affichant 5:20 pouvaient être séparées de trois secondes, et le départage différait entre l'accueil, l'analyse et les objectifs. Les trois suivent désormais la même règle.

---

## [1.58.0] - 2026-09-13

### Corrigé

- **Un classement dit désormais dans quel peloton il a été obtenu :** sur RaceResult, une épreuve publiant une liste par catégorie donnait la taille de la catégorie comme total, sans place au général. Sur mika:timing, les courses qui classent hommes et femmes séparément ne donnaient aucun total. La place et le total viennent maintenant toujours de la même liste.

---

## [1.57.0] - 2026-09-13

### Corrigé

- **Un lien de résultats imparfait n’empêche plus l’import :** coller la page de son propre résultat sur RaceResult (`/details1?pid=…`) fonctionne désormais comme coller la liste. Sur mika:timing, les courses qui publient la recherche sans temps ni lien ne sont plus laissées de côté : la course est trouvée via le sélecteur et le temps vient de la page du coureur.

---

## [1.56.0] - 2026-09-13

### Modifié

- **Le nom d'une course ne répète plus sa ville :** « Paarlauf im Rahmen des Sportabzeichentages - Frankfurt (Oder) » n'affiche que le nom, la ville restant à côté comme toujours. Seulement quand la ville est toute la fin du nom et que ce qui reste nomme encore la course.
- **Sur un parkrun, l'invitation à le relier au catalogue disparaît :** les parkruns n'y vivent pas, leurs occurrences viennent de l'événement parkrun lui-même. Une course simplement nommée « parkrun », reliée à aucun, garde l'invitation.

---

## [1.55.0] - 2026-09-13

### Modifié

- **Les noms de courses ne portent plus l'édition :** « 33. Graz Marathon » devient « Graz Marathon », car la course est la même et le numéro change chaque année. Un nombre qui fait partie du nom (« 10 Marathon in 10 Tagen ») reste.

---

## [1.54.0] - 2026-09-13

### Corrigé

- **Une course créée dans l'administration est enfin trouvable :** elle était enregistrée sans les mots que la recherche interroge, n'apparaissait donc nulle part, et son identifiant bloquait quiconque essayait de la recréer. L'erreur d'identifiant déjà pris mène désormais à la course qui le détient.

---

## [1.53.0] - 2026-09-11

### Ajouté

- **Dire pourquoi une course quitte le catalogue :** elle a pris fin, ce n'est pas une course à pied (triathlon, marche, vélo), ou ce n'est pas une épreuve du tout. La raison est toujours le choix d'une personne, et ce qui n'est pas une course cesse d'être réécrit à chaque collecte.

---

## [1.52.0] - 2026-09-11

### Corrigé

- **Fusionner deux courses fonctionne de nouveau :** quand un champ manquait aux deux (le lien d'inscription, par exemple), la fusion échouait avec « impossible d'enregistrer » et les deux restaient telles quelles.

---

## [1.51.0] - 2026-09-11

### Modifié

- **Les courses retirées sont aussi discrètes que les fusionnées :** dans l'administration, tout ce que le catalogue ne montre pas à un coureur est plus effacé que ce qu'il montre.

---

## [1.50.0] - 2026-09-11

### Modifié

- **Les courses fusionnées se distinguent d'un coup d'œil :** dans l'administration, une course qui pointe vers une autre a un nom et un fond plus discrets, pour ne pas la confondre avec celle que le catalogue affiche.
- **La monnaie d'un tarif se choisit dans une liste :** avec le code et le nom dans ta langue, au lieu de trois lettres tapées à la main, et un tarif sans monnaie ne peut plus être enregistré.
- **Le fuseau horaire n'est plus demandé :** il vient du pays de la course, et ne se choisit que lorsque le pays en a vraiment plusieurs, dans la liste de ce pays seul. C'était un champ répété à chaque édition.
- **Les dates de l'administration utilisent le calendrier de l'app :** écrites comme ta langue les écrit (11/09/2026) et non comme le système du navigateur, et une échéance est désormais une date plus une heure facultative, à l'heure de la course.
- **La page officielle s'ouvre depuis la liste :** chaque course dans l'administration porte désormais un 🔗 vers sa source, pour vérifier la saison suivante sans ouvrir le formulaire.

---

## [1.49.0] - 2026-09-11

### Corrigé

- **Fusionner deux courses garde désormais ce que les deux savaient :** la course qui reste récupère les éditions, dates, tarifs, liens de résultats, site officiel et distances de l'autre. Avant, elle ne faisait que pointer, et l'information disparaissait de la vue.

---

## [1.48.0] - 2026-09-10

### Ajouté

- **Fusionner deux courses du catalogue à la main :** dans l'administration, choisis la course en double, cherche celle qui reste, et fusionne. Avant, seule la file des doublons fusionnait des courses, et certains noms sont incomparables pour n'importe quelle règle.
- **Trouver une course dont le nom est presque tout en chiffres :** taper « S25 » ou « S 25 » trouve maintenant la course, qui n'apparaissait avant qu'en cherchant « Berlin », parmi des centaines.

---

## [1.47.0] - 2026-09-10

### Corrigé

- **Une date mal écrite ne vide plus la page :** une course du catalogue avec une date impossible faisait tomber toute la page de l'événement. Un tiret s'affiche désormais, et l'administration utilise un sélecteur de date qui refuse une date invalide.
- **Répondre \u00ab courses différentes \u00bb retire la paire de la liste :** la réponse était enregistrée mais la paire restait dans le panneau jusqu'au lendemain, comme si le bouton ne faisait rien.

---

## [1.46.0] - 2026-09-10

### Corrigé

- **Des courses différentes ne sont plus fusionnées parce qu'elles partagent un jour :** partager le jour, la ville et la distance avec une course déjà vérifiée n'en fait pas la même course, et elle était traitée comme une copie. Désormais seuls les noms fusionnent deux entrées, et une course dans une commune voisine ("Rüdersdorf bei Berlin", par exemple) ne compte plus comme étant dans la grande ville.

---

## [1.45.0] - 2026-09-10

### Corrigé

- **Proposer une course te relie à elle :** la course que tu proposes est désormais reliée à ton événement, avec le jour et la page de résultats que tu avais déjà. Avant, l'entrée était créée et tu restais dehors.
- **Moins de courses en double :** la même course enregistrée deux fois pour des années différentes est maintenant reconnue, et proposer une course que le catalogue a déjà pour une autre année te relie à celle-là au lieu d'en créer une seconde. La ville d'une proposition vient désormais de la fin du lieu (la ville) et non du début (le parc).

---

## [1.44.0] - 2026-09-10

### Ajouté

- **Relier une course au catalogue rapporte ce que tu as déjà couru :** les éditions courues avec un résultat vérifié arrivent maintenant au catalogue, pas seulement celles à venir.
- **Les résultats de chaque édition au catalogue :** en important un résultat vérifié, la page de résultats de cette année arrive au catalogue, sans rien qui t'identifie (une recherche à ton nom, ou ta ligne du tableau, restent dehors).
- **Les résultats que quelqu'un a déjà trouvés :** sur un événement sans lien de résultats, le catalogue propose la page de cette année, et l'utiliser est ton clic.

### Modifié

- **Le fuseau horaire se choisit dans une liste :** par région et avec l'heure de chacun, au lieu de taper le nom IANA.

### Corrigé

- **Après avoir dit quelle course c'est, la boîte disparaît :** avant, elle redemandait la même chose jusqu'au rechargement de la page.

---

## [1.43.0] - 2026-09-10

### Ajouté

- **La recherche par nom tombe plus juste :** elle utilise chaque mot que tu tapes et place devant celles qui correspondent le mieux, pas les plus proches dans le temps.
- **Proposer une course dit ce qui suit :** le message précise que rien d'autre n'est nécessaire, et qui tient le catalogue voit les propositions en attente.
- **Panneau du catalogue plus rapide :** il montre les courses qui demandent du travail, cinquante à la fois, au lieu de télécharger les cinq mille.
- **Le pays se choisit dans une liste :** avec les noms dans ta langue, au lieu du code à deux lettres.

---

## [1.42.0] - 2026-09-09

### Ajouté

- **Trouver une course par son nom :** le champ de recherche cherche dans tout le catalogue, et non plus seulement dans les courses déjà affichées.
- **Dire quelle course c'est :** relie la course de ton événement au catalogue partagé, et les dates et le tarif de la prochaine édition arrivent remplis.
- **Proposer une course qui manque :** si la course que tu cours n'est pas au catalogue, tu peux la proposer depuis la page de l'événement.

---

## [1.41.0] - 2026-09-09

### Ajouté

- **Doublons dans le catalogue :** chaque course de la file de relecture porte maintenant un lien vers sa source, pour distinguer les deux sur les pages d'où elles viennent.
- **L'inscription arrive déjà remplie :** planifier une course que le catalogue connaît amène ses dates, ses échéances et son tarif déjà dans le formulaire, avec la source en clair. Tant que personne n'a vérifié la fiche, ils restent une suggestion et la date ne compte pas comme confirmée.
- **Ton résultat officiel améliore le catalogue :** en important un résultat vérifié, tu dis au catalogue quel jour la course a eu lieu. Une année qu'il n'avait pas entre tout de suite ; corriger une date qu'il avait déjà demande deux coureurs d'accord. Seul le jour voyage, jamais son auteur, et cela ne déclenche toujours aucun rappel.
- **Ce que ça a coûté, pour les suivants :** marquer une inscription comme faite met le tarif que tu as payé dans le catalogue. Aucun des calendriers que nous lisons ne publie de tarif, donc cela n'existe que parce que les coureurs le disent. Changer un tarif que le catalogue a déjà demande deux coureurs d'accord.

---

## [1.40.0] - 2026-09-09

### Ajouté

- **Des courses près de toi :** la recherche gagne un rayon, de 10 à 250 km, mesuré depuis ta position ou depuis la ville que tu tapes.
- **Des courses en double :** quand deux lignes de la recherche sont une seule course écrite de deux façons, tu peux nous le dire d'un geste.

### Modifié

- **Recherche par distance :** les courses dont le calendrier ne donne la distance que dans la description entrent enfin dans le filtre.

### Corrigé

- **La même course deux fois :** beaucoup moins de doublons dans la liste, quand les sources écrivent la ville, la date ou la langue autrement.

---

## [1.39.0] - 2026-09-04

### Modifié

- **Trouver des courses :** la page demande un filtre avant d'afficher une liste, gagne une recherche par pays, et ramène les résultats page par page au lieu de télécharger tout le catalogue dans le navigateur.

---

## [1.38.0] - 2026-09-04

### Corrigé

- **Courses en double dans le catalogue :** la même course n'y entre plus deux fois quand deux sources la nomment un peu différemment, quand l'une ne publie pas la distance, ou quand le nom de la ville change de place dans le nom.

---

## [1.37.0] - 2026-09-04

### Ajouté

- **Des courses dans 60 pays :** la découverte peut lire un calendrier mondial de 2280 courses, surtout des 5 et 10 km, et des calendriers de semi-marathon de 17 pays. Elle reste éteinte jusqu'à ce que tu les actives.

---

## [1.36.0] - 2026-09-04

### Corrigé

- **Mise à jour du catalogue :** une source lue en partie seulement (par tranches, ou coupée par le site) n'est plus prise pour cassée, ce qui empêchait sa mise à jour.

---

## [1.35.0] - 2026-09-03

### Ajouté

- **Plus de courses courtes :** la découverte peut lire deux calendriers allemands remplis de 5 km, 10 km et semi-marathons. Elle reste éteinte jusqu'à ce que tu les actives.

### Modifié

- **Le catalogue se met à jour source par source :** le catalogue est mis à jour chaque jour, une source à la fois, et une source en panne ne bloque plus les autres.

### Corrigé

- **Self-hosting :** le déploiement des functions échouait depuis la dernière mise à jour des dépendances.

---

## [1.34.0] - 2026-09-03

### Ajouté

- **Deux nouvelles sources :** des marathons dans 55 pays, et des courses allemandes avec le prix de l'inscription. Elle reste éteinte jusqu'à ce que tu les actives.

---

## [1.33.0] - 2026-09-03

### Ajouté

- **La route de la saison :** le hero montre ta dernière course, la prochaine et la course objectif, chacune avec son compte à rebours.

### Modifié

- **Planifier, c'est déplacer :** planifier une course de la bucket list la met au calendrier et la retire de la liste.
- **Alertes de la saison :** elles restent sur la page de la course et ne disparaissent plus quand tu la planifies.

### Corrigé

- **Distances à décimales :** 42,195 km s'enregistre enfin.
- **Courses en double dans le catalogue :** la même course n'y figure plus deux fois sous des noms différents.

---

## [1.32.0] - 2026-09-02

### Ajouté

- **Planification des inscriptions :** la bucket list est désormais groupée par ce qu'il reste à faire, et chaque course peut porter son inscription : quand elle ouvre, quand elle ferme, le tirage, et le délai pour sécuriser une place déjà gagnée. Avec un rappel avant chaque échéance.
- **Une saison autour des courses pivots :** marque les courses qui fixent ton année et l'app suggère où placer une course de préparation, prévient quand quelque chose tombe dans l'affûtage, et montre le temps prévu pour la course pivot.
- **Quand ça échoue :** une course passée sans résultat demande ce qui s'est passé au lieu de dire que tu l'as manquée, un abandon compte comme une course commencée, et un bouton crée la tentative de la saison prochaine.
- **Trouver des courses :** une nouvelle page cherche dans le catalogue par mois, distance et lieu, et ajoute une course à la liste en un clic. Les parkruns près de toi sont inclus.
- **Premiers pas :** le dashboard d'un nouveau compte s'ouvre sur quatre étapes, chacune disant ce que l'app en fait. Il disparaît quand elles sont faites.

### Modifié

- **Comptes en attente de validation :** la connexion est désormais refusée avec le motif, au lieu de laisser entrer dans une app où rien ne pouvait être écrit.
- **Self-hosting :** deux nouvelles sources pour le catalogue, désactivées jusqu'à ce que tu les actives. Voir [`docs/discovery-sources.md`](docs/discovery-sources.md).

---

## [1.31.0] - 2026-09-01

### Ajouté

- **Plus de distances :** 1500 m, 3000 m, 15 km, 10 miles, 30 km, 50 km, 50 miles, 100 km et 100 miles rejoignent les quatre d'origine. Les nouvelles arrivent désactivées : active celles que tu cours dans Réglages, Disciplines.
- **Catalogue de courses :** l'instance connaît désormais des courses par leur nom, avec le mode d'inscription et les échéances et tirages de chaque édition. C'est de là que viendront les alertes avant la fermeture des inscriptions.
- **Espace d'administration :** approuver, bloquer et supprimer des comptes, et tenir le catalogue, dans l'app plutôt que dans la console.

### Modifié

- **Choisir les disciplines devient compact :** les 13 distances sont désormais des pastilles groupées en piste, route et ultra.
- **Self-hosting :** l'administrateur est désormais un utilisateur marqué comme tel, au lieu d'une variable d'environnement. Voir [`docs/self-hosting.md`](docs/self-hosting.md).

---

## [1.30.0] - 2026-09-01

### Supprimé

- **L'import et l'export Excel sont supprimés :** la sauvegarde complète en `.zip` couvre la même chose avec plus de précision, photos, vidéos, fichiers d'activité et objectifs compris, et restaure tout avec les mêmes identifiants. Le tableur n'est plus une voie d'entrée.

---

## [1.29.1] - 2026-08-31

### Modifié

- **Gestion de l'effort plus lisible :** perdre jusqu'à 10 s/km sur la seconde moitié compte désormais comme une allure tenue, et le rouge est réservé aux chutes au-delà de 25 s/km. Le graphique apparaît dès une course, au lieu d'en exiger cinq.
- **Décomptes au singulier :** "1 fois ici" correctement accordé, partout où le nombre de passages sur un parcours est affiché.

---

## [1.29.0] - 2026-08-31

### Ajouté

- **Un temps à battre sur les courses à venir :** ouvre une course à venir sur un parcours déjà couru et vois ta meilleure allure là-bas, et ce qu'elle donne sur cette distance.
- **Le temps à battre aussi sur l'accueil :** la carte de la prochaine course affiche le temps et l'allure à battre quand tu as déjà couru ce parcours.

### Modifié

- **Importer un fichier seulement après la course :** l'import GPX et TCX n'apparaît plus sur les courses à venir, pour qu'un entraînement sur le parcours ne finisse pas classé comme la course.

---

## [1.28.0] - 2026-08-30

### Ajouté

- **Gestion de l'effort :** la page d'analyse montre, course par course, de combien tu as ralenti sur la seconde moitié, et à quelle fréquence cela arrive.
- **Comparaison du même parcours :** ouvre une course déjà faite et vois où elle se situe parmi toutes tes participations, avec la meilleure et la précédente.

---

## [1.27.0] - 2026-08-30

### Ajouté

- **Fichiers d'activité sur les événements :** charge le GPX ou le TCX de ta montre et la course gagne des splits au kilomètre, le parcours sur la carte, l'allure, l'altitude et la fréquence cardiaque. Le temps mesuré est proposé pour remplir le résultat, jamais imposé : c'est le chronométrage officiel qui compte.

---

## [1.26.1] - 2026-08-30

### Modifié

- **Les documents suivent la langue de l'app :** le changelog, l'avis sur les résultats et la politique de confidentialité perdent leur sélecteur propre, et l'arabe se lit de droite à gauche.

---

## [1.26.0] - 2026-08-30

### Ajouté

- **Choisis les disciplines que tu veux voir :** dans Réglages > App, tu peux désactiver les distances que tu ne cours pas. Elles disparaissent des filtres et des sélecteurs. Rien de ce que tu as déjà n'est perdu.

---

## [1.25.0] - 2026-08-30

### Modifié

- **La page Résultats devient la page Analyse :** elle répond à trois questions, avec un sélecteur en haut : comment va cette saison, comment elle se compare aux précédentes, et ce qui a changé depuis toujours. Les anciens liens fonctionnent toujours.
- **Courbe de forme :** chaque course est convertie en son équivalent sur ta distance la plus courue, si bien qu'un 5K et un marathon se comparent sur une même ligne. Avec des temps prévus pour les autres distances.
- **Nouvelles lectures :** place dans le peloton au fil du temps, progression de chaque record, km cumulés face aux saisons précédentes, mois forts et faibles de l'année, et une grille de régularité par courses ou par kilomètres.
- **Allure moyenne de l'année corrigée :** elle est désormais pondérée par la distance. Auparavant un 5K pesait autant qu'un marathon.

---

## [1.24.0] - 2026-08-29

### Modifié

- **Le résultat d'une course se modifie sur la page de l'événement :** la page séparée disparaît. Le temps, la position et le lien vers les résultats officiels sont désormais au même endroit, à côté des chiffres.

---

## [1.23.0] - 2026-08-29

### Modifié

- **Le catalogue parkrun se met à jour tout seul :** les nouvelles courses parkrun apparaissent quelques jours après leur ouverture, sans attendre une mise à jour de l'application.

---

## [1.22.0] - 2026-08-28

### Modifié

- **Le reste de l'app rejoint l'Accueil :** les objectifs sont groupés par état, les filtres sont identiques sur toutes les pages, et la page d'un événement porte le nom de la course comme titre.

---

## [1.21.0] - 2026-08-28

### Modifié

- **Accueil redessiné :** le prochain événement en avant avec son compte à rebours, les chiffres de l'année dans une seule bande, désormais avec les kilomètres parcourus, et une place à part pour les réussites, les objectifs en cours et les records personnels.

---

## [1.20.0] - 2026-08-25

### Ajouté

- **Nouvelle langue, arabe (première version) :** l'app est maintenant disponible en arabe, avec une mise en page de droite à gauche. Choisis-le dans Réglages → Langue.

---

## [1.19.0] - 2026-08-25

### Ajouté

- **Nouvelle langue, français :** l'application, les notes de version, l'avis sur les résultats officiels, la politique de confidentialité, les e-mails de compte et les rappels push sont désormais disponibles en français. Choisis-le dans Paramètres → Langue.

---

## [1.18.0] - 2026-08-17

### Modifié

- **Résultats officiels :** recherche automatique des résultats Parkrun temporairement désactivée : Parkrun bloque les requêtes automatisées provenant d'infrastructures cloud connues. Les résultats peuvent toujours être saisis manuellement.

---

## [1.17.0] - 2026-08-13

### Ajouté

- **Nouveau sélecteur d'emojis :** recherche et accès à tous les emojis Unicode, en remplacement de l'ancienne liste sélectionnée.

---

## [1.16.1] - 2026-08-13

### Ajouté

- **Plus d'emojis :** plus de 50 nouvelles options ajoutées au sélecteur d'emojis des événements et objectifs : animaux, fleurs, nourriture, thèmes d'Halloween et drapeaux d'Asie, d'Amérique du Sud et d'Afrique du Nord.

### Corrigé

- **Statut d'événement :** un événement avec un résultat officiel ne peut plus se retrouver marqué « Manqué ».

---

## [1.16.0] - 2026-08-03

### Ajouté

- **Sauvegarde avec photos et vidéos :** le `.zip` de sauvegarde inclut désormais les fichiers photo et vidéo, pas seulement leurs métadonnées. Tu peux désactiver l'option avant l'export ; au-delà de 300 Mo, la sauvegarde ne conserve que les données.
- **Restauration des photos et vidéos :** avec les fichiers dans le `.zip`, les photos et vidéos reviennent même en mode « tout remplacer » et lors d'une restauration dans un autre compte. Auparavant elles ne survivaient que si elles étaient encore dans le compte.

---

## [1.15.1] - 2026-08-03

### Corrigé

- **Sécurité :** un compte en attente ou refusé ne peut plus s'accorder un accès complet.
- **Paramètres :** sur les instances avec approbation de compte activée, l'enregistrement de la langue, des préférences de notification et du profil de résultats fonctionne de nouveau. Toute écriture était refusée une fois le compte approuvé.

---

## [1.15.0] - 2026-08-03

### Ajouté

- **Sauvegarde complète :** exporte toutes tes données en JSON dans un fichier `.zip` (événements, objectifs, objectifs de performance, bucket list, métadonnées des photos et vidéos, préférences et partages).
- **Restaurer une sauvegarde :** importe un `.zip` de sauvegarde pour récupérer tes données, en conservant les identifiants de document d'origine. Tu peux fusionner avec tes données actuelles ou tout remplacer.

---

## [1.14.2] - 2026-08-02

### Corrigé

- **Résultats officiels :** MikaTiming choisit la bonne colonne de classement général (la disposition varie selon l'événement).
- **Résultats officiels :** nombre de finishers MikaTiming sans filtre de sexe (en-tête de liste).

---

## [1.14.1] - 2026-08-01

### Corrigé

- **Résultats officiels :** connecteur MikaTiming (recherche multi-événements et temps nets) ; plus de mémoire pour la fonction de recherche.

---

## [1.14.0] - 2026-07-30

### Ajouté

- **Auto-hébergement :** tu peux exiger une approbation manuelle des nouveaux comptes : un email à l'administrateur pour approuver ou refuser, et un avis à l'utilisateur. Optionnel. Voir [`docs/self-hosting.md`](docs/self-hosting.md).

---

## [1.13.0] - 2026-07-23

### Ajouté

- **Souvenirs :** visionneuse pour afficher photos et vidéos en plein écran, avec navigation par flèches, clavier et balayage sur mobile.

---

## [1.12.1] - 2026-07-23

### Modifié

- Plusieurs mises à jour de performance et de sécurité.

---

## [1.12.0] - 2026-07-23

### Ajouté

- **Langues :** prise en charge de l'espagnol (es-ES) et de l'allemand : interface, libellés d'emojis, rappels push, changelog, politique de confidentialité et avis sur les résultats officiels.
- **Paramètres :** sélecteur de langue avec Português, English, Español et Deutsch.

### Modifié

- Les clés de traduction manquantes retombent sur l'anglais ; détection de la langue du navigateur pour `pt`, `en`, `es` et `de`.

---

## [1.11.0] - 2026-07-20

### Ajouté

- **Confidentialité :** lien vers la politique de confidentialité dans le pied de page de l'application.

### Corrigé

- **Confidentialité :** la page utilise la même mise en page, le même thème et la même navigation que le reste de l'application.

### Modifié

- Intervalle minimum entre deux recherches de résultats officiels porté à **10 secondes**, avec compte à rebours sur le bouton.

---

## [1.10.0] - 2026-07-19

### Ajouté

- **Parkrun :** création d'événement dédiée avec recherche dans le catalogue mondial, favoris et pays dans l'autocomplétion.
- **Parkrun :** favoris dans le profil de résultats ; les événements choisis sont ajoutés automatiquement aux favoris.

### Corrigé

- **Parkrun :** changer la sélection dans l'autocomplétion met de nouveau à jour le lieu et la carte.

### Modifié

- **Parkrun :** import de résultats plus fiable, avec le bon événement enregistré sur la fiche.

---

## [1.9.2] - 2026-07-19

### Ajouté

- **Google Analytics** intégré à l'application.

### Corrigé

- **Parkrun :** import des résultats officiels en échec dans certains environnements.

### Modifié

- Intervalle minimum entre deux recherches de résultats officiels réduit à **5 secondes**, avec compte à rebours sur le bouton.

---

## [1.9.1] - 2026-07-19

### Corrigé

- **MyRaceResult :** recherche dans les événements à plusieurs catégories (ex. Mittsommerlauf).

### Modifié

- **MyRaceResult :** prise en charge des résultats intégrés aux pages d'événement et du classement général par temps.

---

## [1.9.0] - 2026-07-09

### Ajouté

- Connecteur **mika:timing** (Marathon de Chicago, Marathon de Londres, etc.).

### Modifié

- Liste des plateformes prises en charge dans les Paramètres triée par ordre alphabétique.

---

## [1.8.0] - 2026-07-09

### Ajouté

- Connecteur **Tímataka** (timataka.net / timataka.is).

---

## [1.7.0] - 2026-07-09

### Ajouté

- **Notifications push** avec rappels même quand l'application est fermée.

### Modifié

- Paramètres de notification mis à jour ; langue de l'application utilisée pour les messages distants.

---

## [1.6.0] - 2026-07-08

### Ajouté

- Connecteur **Wiclax** (résultats de course en direct).

---

## [1.5.1] - 2026-07-08

### Ajouté

- Page **Nouveautés** (`/novidades`) avec l'historique des versions ; lien depuis la version en pied de page.
- Crédit **Seven Panda Labs** dans le pied de page.

---

## [1.5.0] - 2026-07-08

### Ajouté

- Connecteur **VCRunning** (Valencia Ciudad del Running).
- Changelog versionné en portugais et en anglais.

---

## [1.4.0] - 2026-07-08

### Ajouté

- Améliorations UX pour les événements **Parkrun** : configuration de l'identifiant Parkrunner et formulaire simplifié.

---

## [1.3.2] - 2026-07-07

### Ajouté

- Plus de messages de chargement dans la voix de la marque.

---

## [1.3.1] - 2026-07-07

### Ajouté

- Voix de la marque dans les états vides, les messages de chargement et de succès.
- Documentation de la voix dans [docs/voice.md](docs/voice.md).

### Corrigé

- Départage des records personnels par le temps quand l'allure et la distance sont identiques.

---

## [1.3.0] - 2026-07-06

### Modifié

- Paramètres réorganisés ; le partage a été déplacé dans les Paramètres.

---

## [1.2.0] - 2026-07-06

### Ajouté

- Résultats partagés sur la page Résultats, avec des séparateurs par ami.

### Corrigé

- Dates dans les données partagées reçues des amis.

---

## [1.1.0] - 2026-07-06

### Ajouté

- Vues partagées dans les sections Événements et Objectifs.

---

## [1.0.2] - 2026-07-06

### Corrigé

- E-mail du propriétaire visible sur les invitations de partage reçues.

---

## [1.0.1] - 2026-07-06

### Ajouté

- Modification des permissions de partage et avis d'invitation en attente.

---

## [1.0.0] - 2026-07-06

Jalon : partage de données entre amis.

### Ajouté

- Partage d'événements, d'objectifs et de résultats avec invitations par e-mail.
- Permissions configurables par domaine (événements, objectifs, résultats, objectifs de performance).

---

## [0.22.0] - 2026-07-06

### Ajouté

- Fondations du partage avec des amis.

---

## [0.21.0] - 2026-07-06

### Ajouté

- Mode sombre avec préférence système.

---

## [0.20.0] - 2026-07-05

### Ajouté

- Connecteur **Ultimate Sport Service**.

---

## [0.19.1] - 2026-07-05

### Corrigé

- **RunCzech :** temps puce au lieu du temps officiel (gun time).

---

## [0.19.0] - 2026-07-05

### Ajouté

- Connecteur **RunCzech**.

---

## [0.18.1] - 2026-07-05

### Corrigé

- **NSF Berlin :** tableaux à colonnes variables.

---

## [0.18.0] - 2026-07-05

### Ajouté

- Connecteur **NSF Berlin**.

---

## [0.17.2] - 2026-07-05

### Corrigé

- **ZielZeit :** temps net au lieu du temps brut.

---

## [0.17.1] - 2026-07-05

### Corrigé

- **EQ Timing :** classement général basé sur les finishers de l'étape.

---

## [0.17.0] - 2026-07-05

### Ajouté

- Connecteur **EQ Timing**.

---

## [0.16.0] - 2026-07-05

### Ajouté

- Connecteur **ZielZeit**.

---

## [0.15.0] - 2026-07-05

### Ajouté

- Connecteur **Strassenlauf.org**.

---

## [0.14.1] - 2026-07-05

### Corrigé

- **MyRacePartner :** recherche plus robuste.

---

## [0.14.0] - 2026-07-05

### Ajouté

- Connecteur **MyRacePartner**.

---

## [0.13.1] - 2026-07-05

### Corrigé

- **MaxFunSports :** nombre de finishers dans les URL intégrées.

---

## [0.13.0] - 2026-07-05

### Ajouté

- Connecteur **MaxFunSports**.

---

## [0.12.2] - 2026-07-05

### Corrigé

- **SCC Events :** compétition SCC Läufer incluse dans la recherche.

---

## [0.12.1] - 2026-07-05

### Corrigé

- **SCC Events :** détection d'URL élargie.

---

## [0.12.0] - 2026-07-05

### Ajouté

- Connecteur **SCC Events**.

---

## [0.11.1] - 2026-07-05

### Corrigé

- **MyRaceResult :** recherche dans les catégories exclues de la liste principale.

---

## [0.11.0] - 2026-07-05

### Ajouté

- Connecteur **MyRaceResult**.

### Corrigé

- **Parkrun**, **Davengo** et **Sporthive :** diverses améliorations de l'import des résultats.

---

## [0.9.0] - 2026-07-04

Jalon : résultats officiels automatiques.

### Ajouté

- Import des résultats officiels pour **Sporthive**, **Davengo** et **Parkrun**.
- Icône de résultat vérifié dans les listes.
- Nombre de finishers pour Parkrun et Davengo.

### Corrigé

- Analyse du tableau de résultats Parkrun.

---

## [0.8.0] - 2026-07-04

### Corrigé

- La carte ne recouvre plus les boîtes de dialogue.

### Modifié

- Ordre des éléments de la navigation principale.

---

## [0.7.0] - 2026-07-04

### Ajouté

- Carte sur la bucket list et la page Résultats.
- Plus d'emojis disponibles.

---

## [0.6.2] - 2026-07-02

### Ajouté

- Légende des états dans la vue carte.

---

## [0.6.1] - 2026-07-02

### Corrigé

- Alertes de sécurité des dépendances.

---

## [0.6.0] - 2026-06-30

### Ajouté

- Autocomplétion de lieu et carte sur la bucket list.

---

## [0.5.4] - 2026-06-30

### Ajouté

- Aperçu de la carte dans le formulaire d'événement.

---

## [0.5.3] - 2026-06-30

### Corrigé

- Regroupement des marqueurs sur la carte.

---

## [0.5.2] - 2026-06-30

### Corrigé

- Recherche de lieu redondante après la sélection d'une suggestion.

---

## [0.5.1] - 2026-06-30

### Ajouté

- Autocomplétion de lieu et géocodage.
- Carte sur le détail de l'événement.

---

## [0.5.0] - 2026-06-29

Jalon : mode carte.

### Ajouté

- Coordonnées sur les événements et vue **Liste | Carte** sur la page Événements.
- Panneau pour les événements sans lieu défini.

---

## [0.4.3] - 2026-06-29

### Corrigé

- Photos et vidéos d'événement en production.

---

## [0.4.2] - 2026-06-29

### Corrigé

- Permissions d'accès aux photos et vidéos.

---

## [0.4.1] - 2026-06-29

### Corrigé

- Chargement des souvenirs (photos/vidéos).

---

## [0.4.0] - 2026-06-29

Jalon : photos et vidéos d'événement.

### Ajouté

- Envoi de photos et vidéos sur le détail de l'événement (jusqu'à 10 fichiers ; vidéo de 2 min max).
- Galerie de souvenirs par événement.

### Corrigé

- La galerie se met à jour immédiatement après l'envoi.

---

## [0.2.0] - 2026-06-28

Jalon : internationalisation.

### Ajouté

- Prise en charge de **pt-PT** et **en-GB**.
- Plusieurs disciplines par élément de la bucket list.
- Vue détaillée d'événement et récupération vers la bucket list.
- États Échoué, Dépassé et Pulvérisé pour les objectifs de performance.
- Jours avant le prochain événement sur le tableau de bord.
- Version de l'application en pied de page.

### Modifié

- État « Programmé » renommé « Planifié ».
- Déconnexion déplacée dans les Paramètres.

### Corrigé

- Contraste et filtres d'état ; légende et tableau dans Résultats.
- Isolation des données par utilisateur.

---

## [0.1.0] - 2026-06-26

Jalon : **MVP**, remplacement du tableur Excel par une PWA.

### Ajouté

- Application web avec connexion Google, données dans le cloud et mode hors ligne.
- Gestion des événements, résultats et objectifs annuels ; tableau de bord avec graphiques.
- Import et export Excel.
- **Bucket list**, calendrier, objectifs de performance et notifications locales.
- Paramètres, records personnels et installation PWA.

### Corrigé

- Connexion et synchronisation hors ligne entre plusieurs onglets.
