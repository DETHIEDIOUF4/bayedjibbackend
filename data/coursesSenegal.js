export const courses = [
  {
    title: 'Introduction au Code de la Route Sénégalais',
    description: 'Loi n° 2002-30 et décret 2004-13 — bases de la circulation au Sénégal',
    category: 'reglementation',
    order: 1,
    duration: 20,
    signCodes: ['EB1', 'EB2'],
    content: `# Code de la Route du Sénégal

## Cadre juridique
Le code de la route sénégalais est régi par :
- **Loi n° 2002-30** du 24 décembre 2002 portant Code de la Route
- **Décret n° 2004-13** du 19 janvier 2004 fixant les règles d'application

## Définition d'une route
Une route est tout chemin de statut public ouvert à la circulation. Elle comprend :
- La **chaussée** (partie roulante)
- Les **accotements**
- La **signalisation**

## Classification des routes au Sénégal
1. **Autoroutes** — voies à accès réglementé, vitesse max 110 km/h
2. **Routes nationales** — axes principaux interurbains
3. **Routes régionales et communales** — voirie locale

## Règle fondamentale
Au Sénégal, la circulation s'effectue sur le **côté droit** de la chaussée, sauf signalisation contraire.

## Examen théorique officiel
- **25 questions** à choix multiples
- **15 minutes** maximum
- **20 bonnes réponses** minimum pour réussir (80 %)
- Centre d'examen : **Front de Terre** (Dakar), ou centres régionaux
- Langues : **français** ou **wolof**

> **Important** : Les règles du code ne sont opposables aux usagers que si elles sont matérialisées par des panneaux ou signes conformes à l'Annexe P du décret.`,
  },
  {
    title: 'Panneaux de Danger (Type A)',
    description: 'Panneaux triangulaires — annoncent un danger à l\'approche',
    category: 'signalisation',
    order: 2,
    duration: 25,
    signCodes: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8', 'A9', 'A13'],
    content: `# Panneaux de Danger — Type A

## Caractéristiques
- Forme : **triangle équilatéral**
- Fond : **blanc**
- Bordure : **rouge**
- Fonction : **avertir** d'un danger à l'approche

## Panneaux principaux (Annexe P)

### Virages
- **A1** — Virage dangereux à droite
- **A2** — Virage dangereux à gauche
- **A3** — Succession de virages

### Chaussée et obstacles
- **A4** — Chaussée glissante (pluie, boue, sable)
- **A13** — Descente dangereuse

### Usagers vulnérables
- **A5** — Passage pour piétons
- **A8** — Traversée de cavaliers
- **A9** — Passage d'animaux domestiques

### Autres dangers
- **A6** — Passage à niveau sans barrières
- **A7** — Autres dangers (panneau avec mention complémentaire)

## Comportement du conducteur
1. **Réduire la vitesse** dès l'aperception du panneau
2. **Renforcer la vigilance**
3. Adapter sa conduite aux conditions (pluie, nuit, brouillard)
4. Ne jamais **doubler** dans une zone de danger signalée

> Au Sénégal, les panneaux sont normés selon la convention de l'Annexe P du décret 2004-13, similaire aux normes NF utilisées par Signalétique Sénégal.`,
  },
  {
    title: 'Panneaux d\'Interdiction (Type B)',
    description: 'Panneaux circulaires à bordure rouge — interdictions',
    category: 'signalisation',
    order: 3,
    duration: 25,
    signCodes: ['B0', 'B1', 'B2', 'B3', 'B6', 'B14', 'B15', 'B16', 'B17'],
    content: `# Panneaux d'Interdiction — Type B

## Caractéristiques
- Forme : **circulaire**
- Fond : **blanc**
- Bordure : **rouge**
- Fonction : **interdire** une manœuvre ou imposer une limite

## Interdictions de circulation
- **B1 — Sens interdit** : accès interdit dans cette direction
- **B6 — Interdiction aux véhicules à moteur**

## Interdictions de manœuvres
- **B2 — Interdiction de tourner à gauche**
- **B3 — Interdiction de dépasser** : ne pas dépasser les véhicules à moteur

## Limitations de vitesse au Sénégal
- **B14 — 50 km/h** : agglomération (par défaut)
- **B15 — 90 km/h** : routes hors agglomération
- **B16 — 110 km/h** : autoroutes

## Panneaux de priorité intégrés
- **B0 / STOP** : arrêt absolu obligatoire (octogone rouge)
- **B17 — Cédez le passage** : triangle pointe vers le bas

## Sanctions
Le non-respect d'un panneau d'interdiction constitue une infraction répertoriée à l'**Annexe Q** du décret 2004-13, passible d'amende et de retrait de points.`,
  },
  {
    title: 'Panneaux d\'Obligation (Type C)',
    description: 'Panneaux circulaires bleus — imposent une manœuvre',
    category: 'signalisation',
    order: 4,
    duration: 15,
    signCodes: ['C1', 'C2', 'C3'],
    content: `# Panneaux d'Obligation — Type C

## Caractéristiques
- Forme : **circulaire**
- Fond : **bleu**
- Pictogramme : **blanc**
- Fonction : **imposer** une direction ou une manœuvre

## Panneaux principaux
- **C1 — Direction obligatoire à droite**
- **C2 — Contournement obligatoire** (obstacle par la droite)
- **C3 — Aller tout droit obligatoire**

## Différence avec les panneaux d'indication
Les panneaux d'**obligation** (rond bleu) imposent une action, tandis que les panneaux d'**indication** (carré/rectangle) informent sans imposer.

## Comportement
- Respecter impérativement la direction imposée
- Ne pas confondre avec une simple recommandation
- En cas de non-respect : infraction au code de la route`,
  },
  {
    title: 'Panneaux d\'Indication et de Direction',
    description: 'Panneaux rectangulaires — informent et guident',
    category: 'signalisation',
    order: 5,
    duration: 20,
    signCodes: ['EB1', 'EB2', 'D1', 'AB1', 'AB2'],
    content: `# Panneaux d'Indication et de Direction

## Types EB — Agglomération
- **EB1 — Entrée en agglomération** : début de zone 50 km/h (ex : DAKAR, THIÈS, SAINT-LOUIS)
- **EB2 — Fin d'agglomération** : fin de la limitation urbaine

## Types D — Direction
- **D1 — Indication de direction** : fond crème, bordure bleue
- Indiquent les localités, distances et bifurcations

## Types AB — Priorité
- **AB1 — Route prioritaire** : losange blanc, vous avez la priorité
- **AB2 — Fin de route prioritaire**
- **AB3 — Priorité par rapport à la route transversale**

## Autres indications (Annexe P)
- **Parking** — fond bleu, symbole blanc
- **Hôpital** — fond bleu, croix blanche
- **Poste de secours** — fond bleu, croix rouge
- **Voies privées** — fond crème, bordure bleue

## Sur l'autoroute de l'Avenir (Sénégal)
Panneaux spécifiques : limitation 110 km/h, début/fin autoroute, sorties, péage.`,
  },
  {
    title: 'Feux Tricolores et Signalisation Lumineuse',
    description: 'Feux rouge, orange, vert et signaux des agents',
    category: 'signalisation',
    order: 6,
    duration: 18,
    signCodes: ['FEU_R', 'FEU_O', 'FEU_V', 'B0', 'B17'],
    content: `# Feux Tricolores et Signalisation Lumineuse

## Feu rouge
- **Arrêt obligatoire** avant la ligne d'arrêt
- Ne pas franchir l'intersection
- Attendre le feu vert

## Feu orange
- **Arrêt** sauf si l'arrêt est dangereux (trop près du feu)
- Ne pas accélérer pour « passer avant le rouge »

## Feu vert
- **Passage autorisé** si l'intersection est libre
- Céder le passage aux piétons engagés

## Feu clignotant orange
- Intersection avec **circulation prudente**
- Appliquer les règles de priorité (priorité à droite)

## Signaux des agents de circulation
Les indications d'un agent habilité **priment** sur tous les panneaux et feux (Article 38 du décret 2004-13).

## Éclairage des véhicules (Art. 71-83)
- **Feux de croisement** : obligatoires de nuit et par visibilité réduite
- **Feux de route** : routes non éclairées (sans éblouir)
- **Feux de brouillard arrière** : uniquement par brouillard dense
- **Feux de détresse** : en cas d'immobilisation dangereuse`,
  },
  {
    title: 'Règles de Priorité aux Intersections',
    description: 'Priorité à droite, STOP, cédez le passage et ronds-points',
    category: 'priorites',
    order: 7,
    duration: 22,
    signCodes: ['B0', 'B17', 'AB1', 'AB3'],
    content: `# Règles de Priorité — Sénégal

## Priorité à droite (règle générale)
À toute intersection **sans signalisation**, la priorité appartient au véhicule venant de **droite**.

## Intersection avec STOP (B0)
1. **Arrêt complet** à la ligne
2. Céder le passage à tous les véhicules des routes prioritaires
3. Ne repartir que lorsque la voie est libre

## Intersection avec Cédez le passage (B17)
1. **Ralentir**
2. S'arrêter si nécessaire
3. Laisser passer les véhicules sur la route prioritaire

## Route prioritaire (AB1)
- Vous avez la priorité aux intersections jusqu'au panneau AB2
- Restez vigilant malgré la priorité

## Carrefours à sens giratoire (rond-points)
- **Priorité aux véhicules déjà engagés** dans le rond-point
- Utiliser le clignotant à l'entrée et à la sortie

## Véhicules prioritaires
Police, gendarmerie, pompiers, SAMU en **mission urgente** (gyrophare + sirène) :
- Céder le passage **immédiatement**
- Faciliter leur passage sans créer de danger

## Piétons
- Priorité aux piétons sur les **passages protégés**
- Ralentir aux passages non protégés`,
  },
  {
    title: 'Limitations de Vitesse au Sénégal',
    description: 'Vitesses maximales selon le type de route (Annexe O)',
    category: 'reglementation',
    order: 8,
    duration: 18,
    signCodes: ['B14', 'B15', 'B16', 'EB1', 'EB2'],
    content: `# Limitations de Vitesse — Sénégal

## Vitesses maximales autorisées

| Type de route | Vitesse max |
|---------------|-------------|
| Agglomération | **50 km/h** |
| Route nationale (hors agglom.) | **90 km/h** |
| Autoroute | **110 km/h** |

## Règles importantes
- La vitesse maximale n'est **pas un objectif** — adaptez-vous aux conditions
- Par **pluie** ou **brouillard** : réduire significativement
- Par **visibilité insuffisante** : vitesse modérée

## Distance de sécurité
- Maintenir une distance suffisante avec le véhicule devant
- Règle pratique : **2 secondes** minimum (plus par pluie)

## Dépassement
- Interdit si panneau **B3** (interdiction de dépasser)
- Interdit aux intersections, passages piétons, virages sans visibilité
- Toujours vérifier rétroviseurs et angle mort

## Sanctions (excès de vitesse)
L'Annexe Q prévoit des amendes et sanctions pour excès de vitesse, proportionnelles au dépassement constaté.`,
  },
  {
    title: 'Équipements Obligatoires des Véhicules',
    description: 'Décret 2004-13 — sécurité, éclairage et équipements',
    category: 'securite',
    order: 9,
    duration: 20,
    signCodes: [],
    content: `# Équipements Obligatoires — Sénégal

Selon le **décret 2004-13**, tout véhicule doit disposer de :

## Sécurité passive
- **Ceintures de sécurité** avant et arrière (obligatoires pour tous)
- **Rétroviseurs** intérieur et extérieurs
- **Pare-brise** en bon état

## Sécurité active
- **Triangle de pré-signalisation** (2 triangles obligatoires — Art. I-44/I-45)
- **Roue de secours** en bon état
- **Cric** et outils de changement
- **Extincteur** (véhicules de transport)
- **Trousse de secours**

## Éclairage obligatoire
- Feux de croisement, feux de route, feux de stop
- Feux de position avant et arrière
- Feux indicateurs de changement de direction (clignotants)
- Éclairage de plaque d'immatriculation

## En cas de panne ou d'accident
1. Allumer les **feux de détresse**
2. Placer les **triangles** de pré-signalisation (avant et arrière)
3. Porter le **gilet réfléchissant** si disponible
4. Appeler les secours : **18** (Pompiers), **17** (Police), **15** (SAMU)

> Questions fréquentes à l'examen : équipements obligatoires, triangles, éclairage de nuit.`,
  },
  {
    title: 'Infractions et Sanctions (Annexe Q)',
    description: 'Contraventions, amendes et peines au Sénégal',
    category: 'reglementation',
    order: 10,
    duration: 22,
    signCodes: [],
    content: `# Infractions et Sanctions — Sénégal

## Annexe Q — Casier des contraventions

### Infractions courantes
- **Conduite sans permis** : amende 20 000 à 50 000 FCFA + emprisonnement 6 mois à 2 ans
- **Non-port de ceinture** : amende
- **Usage du téléphone** au volant : amende
- **Excès de vitesse** : amende proportionnelle
- **Défaut d'éclairage** : amende (Art. 82)
- **Non-respect du STOP** : amende
- **Conduite en état d'ivresse** : sanctions sévères (Annexe R)

## Tricherie à l'examen
- **Exclusion de 6 mois** en cas de tricherie au permis
- Interdiction de repasser l'examen pendant cette période

## Contrôles routiers
- La **Police** et la **Gendarmerie** sont habilitées au contrôle
- Présenter : permis, carte grise, assurance, visite technique

## Casier et récidive
Les infractions sont inscrites au casier. La récidive entraîne des sanctions aggravées.

> **Conseil examen** : mémorisez les sanctions les plus fréquemment posées en QCM.`,
  },
  {
    title: 'Conduite en Agglomération',
    description: 'Règles spécifiques en ville — Dakar, Thiès, Saint-Louis',
    category: 'conduite',
    order: 11,
    duration: 20,
    signCodes: ['EB1', 'A5', 'B14'],
    content: `# Conduite en Agglomération

## Entrée en agglomération
Le panneau **EB1** marque le début de la zone urbaine :
- Vitesse limitée à **50 km/h** sauf indication contraire
- Vigilance accrue (piétons, taxis, motos, marchés)

## Comportement en ville
- **Priorité aux piétons** aux passages protégés
- Attention aux **motos-taxis** et **cars rapides**
- Ne pas bloquer les intersections
- Respecter les **couloirs de bus** si signalisés

## Stationnement
- Interdit sur **trottoir**, **passage piéton**, **arrêt de bus**
- Interdit en **double file**
- Stationnement gênant = amende + fourrière possible

## Klaxon
- Utilisation limitée en agglomération
- Uniquement en cas de **danger imminent**

## Spécificités Dakar
- Circulation dense aux heures de pointe
- Attention aux **nids-de-poule** et chaussée dégradée par la pluie
- Zones scolaires : ralentir aux heures d'entrée/sortie`,
  },
  {
    title: 'Conduite de Nuit et Conditions Difficiles',
    description: 'Pluie, brouillard, nuit — conduite sécurisée au Sénégal',
    category: 'conduite',
    order: 12,
    duration: 18,
    signCodes: ['A4', 'FEU_R'],
    content: `# Conduite de Nuit et Conditions Difficiles

## Conduite de nuit
- Allumer les **feux de croisement** dès la tombée de la nuit
- Passer aux **feux de route** sur routes non éclairées (sans éblouir)
- Réduire la vitesse — distance de freinage augmentée
- Ne pas fixer les phares des véhicules en face

## Conduite sous la pluie ( saison des pluies au Sénégal )
- Allumer les feux de croisement
- **Doubler** la distance de sécurité
- Attention à l'**aquaplaning** et aux chaussées glissantes (panneau A4)
- Éviter les freinages brusques

## Brouillard
- Feux de brouillard **avant** si visibilité < 200 m
- Feux de brouillard **arrière** uniquement si visibilité < 50 m
- Vitesse très réduite

## Routes non goudronnées
- Fréquentes en zone rurale sénégalaise
- Réduire la vitesse
- Attention aux poussière (visibilité) et ornières

## En cas d'accident
1. Sécuriser les lieux (triangles, feux de détresse)
2. Alerter les secours
3. Ne pas déplacer les blessés sauf danger imminent
4. Remplir un **constat amiable** si possible`,
  },
];
