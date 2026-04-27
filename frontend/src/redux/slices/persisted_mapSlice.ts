import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CHARACTER_ELEMENTS_NAMES, ELEMENT_TYPE, HERO_MODES, MapElement, questionBlockType } from '../../types/map';

export interface MapState {
  elements: Array<MapElement | null>;
  elementsOnScreen: Array<MapElement>;
  elementsCreationBlocked: boolean;
  subBlockContainers: Array<any>;
  startIndex: number,
  endIndex: number,
  currentIndex: number,
  heroMode: HERO_MODES
}

export enum GOLEM_IDS {
  "golem1",
  "golem2"
}

const initialState: MapState = {
  elements: [
    {
  type: ELEMENT_TYPE.challenge,
  id: "challenge-identite-inverse-01",
  name: "Défi Identité et Inversion",
  topScore: "0",
  questionBlocks: {
    1: {
      name: "Identité additive",
      questions: [
        { value: "a + 0 = a", true: true, explanation: "C'est la définition exacte de la propriété d'identité additive : ajouter 0 à tout nombre réel laisse ce nombre inchangé." },
        { value: "L'identité additive est le nombre 0.", true: true, explanation: "0 est l'unique élément neutre de l'addition : il est le seul nombre qui, ajouté à a, redonne a." },
        { value: "L'identité additive est le nombre 1.", true: false, explanation: "1 est l'identité multiplicative, pas additive. L'élément neutre de l'addition est 0." },
        { value: "(−6) + 0 = −6", true: true, explanation: "La propriété s'applique aussi aux nombres négatifs : ajouter 0 ne change pas la valeur." },
        { value: "a + 0 = 0", true: false, explanation: "a + 0 = a, pas 0. L'identité additive signifie que le nombre reste inchangé, il ne devient pas 0." }
      ]
    },
    2: {
      name: "Identité multiplicative",
      questions: [
        { value: "a × 1 = a", true: true, explanation: "C'est la définition exacte de la propriété d'identité multiplicative : multiplier par 1 laisse tout nombre inchangé." },
        { value: "L'identité multiplicative est le nombre 1.", true: true, explanation: "1 est l'unique élément neutre de la multiplication : il est le seul nombre qui, multiplié par a, redonne a." },
        { value: "L'identité multiplicative est le nombre 0.", true: false, explanation: "0 est l'identité additive. L'élément neutre de la multiplication est 1." },
        { value: "23 × 1 = 23", true: true, explanation: "La propriété s'applique à tout nombre réel, y compris les grands entiers." },
        { value: "a × 1 = 1", true: false, explanation: "a × 1 = a, pas 1. Multiplier par 1 conserve la valeur du nombre, elle ne devient pas 1." }
      ]
    },
    3: {
      name: "Portée des propriétés d'identité",
      questions: [
        { value: "Ces propriétés s'appliquent à tous les nombres réels.", true: true, explanation: "Il n'existe aucune exception : les identités additive et multiplicative fonctionnent pour absolument tous les réels." },
        { value: "Ces propriétés s'appliquent aussi aux nombres 0 et 1.", true: true, explanation: "0 et 1 ne sont pas des exceptions : 0 + 0 = 0 et 1 × 1 = 1 sont tous les deux valides." },
        { value: "0 + 0 = 0", true: true, explanation: "La propriété d'identité additive appliquée à 0 lui-même : 0 + 0 = 0, ce qui est correct." },
        { value: "1 × 1 = 1", true: true, explanation: "La propriété d'identité multiplicative appliquée à 1 lui-même : 1 × 1 = 1, ce qui est correct." },
        { value: "L'identité additive ne fonctionne pas pour les nombres négatifs.", true: false, explanation: "Faux. La propriété vaut pour tous les réels sans exception, y compris les négatifs : (−5) + 0 = −5." }
      ]
    },
    4: {
      name: "Inverse additif",
      questions: [
        { value: "a + (−a) = 0", true: true, explanation: "C'est la définition de l'inverse additif : l'opposé d'un nombre est celui qui, ajouté à ce nombre, donne 0." },
        { value: "L'inverse additif de −8 est 8.", true: true, explanation: "(−8) + 8 = 0. L'opposé d'un nombre négatif est le nombre positif de même valeur absolue." },
        { value: "L'inverse additif de a est noté −a.", true: true, explanation: "La notation −a désigne l'opposé de a, c'est-à-dire son inverse additif." },
        { value: "L'inverse additif de 5 est 1/5.", true: false, explanation: "1/5 est l'inverse multiplicatif de 5. L'inverse additif (opposé) de 5 est −5." },
        { value: "Tout nombre réel possède un inverse additif.", true: true, explanation: "Pour tout réel a, son opposé −a existe toujours et vérifie a + (−a) = 0, sans aucune exception." }
      ]
    },
    5: {
      name: "Inverse multiplicatif",
      questions: [
        { value: "a × (1/a) = 1", true: true, explanation: "C'est la définition de l'inverse multiplicatif : le réciproque d'un nombre est celui qui, multiplié par ce nombre, donne 1." },
        { value: "L'inverse multiplicatif de a est noté 1/a.", true: true, explanation: "La notation 1/a désigne le réciproque de a, c'est-à-dire son inverse multiplicatif." },
        { value: "L'inverse multiplicatif de 0 existe.", true: false, explanation: "L'inverse de 0 n'est pas défini car diviser par 0 est impossible. C'est la seule exception à cette propriété." },
        { value: "L'inverse multiplicatif de −2/3 est −3/2.", true: true, explanation: "(−2/3) × (−3/2) = 1. Pour trouver le réciproque d'une fraction, on inverse numérateur et dénominateur." },
        { value: "Tout nombre réel possède un inverse multiplicatif.", true: false, explanation: "Presque : tous les réels sauf 0 possèdent un inverse multiplicatif. 0 est la seule exception." }
      ]
    },
    6: {
      name: "Confusions opposé / réciproque",
      questions: [
        { value: "L'opposé de 3 est −3.", true: true, explanation: "3 + (−3) = 0. L'opposé (inverse additif) de 3 est bien −3." },
        { value: "Le réciproque de 3 est −3.", true: false, explanation: "−3 est l'opposé de 3, pas son réciproque. Le réciproque (inverse multiplicatif) de 3 est 1/3." },
        { value: "L'opposé et le réciproque d'un nombre sont toujours différents.", true: false, explanation: "Pour a = −1, l'opposé est 1 et le réciproque est aussi −1. Ce n'est pas systématiquement différent." },
        { value: "L'inverse additif de a est 1/a.", true: false, explanation: "1/a est l'inverse multiplicatif. L'inverse additif de a est −a." },
        { value: "Le réciproque de 1/4 est 4.", true: true, explanation: "(1/4) × 4 = 1. Pour trouver le réciproque d'une fraction, on inverse numérateur et dénominateur : 1/(1/4) = 4." }
      ]
    },
    7: {
      name: "Pièges fréquents",
      questions: [
        { value: "L'inverse additif de 0 est 0.", true: true, explanation: "0 + 0 = 0. L'opposé de 0 est 0 lui-même, ce qui est cohérent avec la définition." },
        { value: "L'identité multiplicative fonctionne pour les nombres négatifs.", true: true, explanation: "(−6) × 1 = −6. La propriété vaut pour tous les réels sans exception, y compris les négatifs." },
        { value: "L'inverse multiplicatif de 1 est 1.", true: true, explanation: "1 × 1 = 1. Le réciproque de 1 est 1 lui-même." },
        { value: "L'inverse multiplicatif de −1 est 1.", true: false, explanation: "(−1) × (−1) = 1. Le réciproque de −1 est −1 lui-même, pas 1." },
        { value: "a + 0 = a est valide même si a = 0.", true: true, explanation: "0 + 0 = 0. La propriété d'identité additive ne fait aucune exception, même pour a = 0." }
      ]
    },
    8: {
      name: "Révisions globales",
      questions: [
        { value: "0 est l'élément neutre de l'addition.", true: true, explanation: "a + 0 = a pour tout réel a. 0 est l'unique identité additive." },
        { value: "1 est l'élément neutre de la multiplication.", true: true, explanation: "a × 1 = a pour tout réel a. 1 est l'unique identité multiplicative." },
        { value: "L'inverse additif annule le nombre en donnant 0.", true: true, explanation: "a + (−a) = 0. L'opposé d'un nombre est précisément celui qui, ajouté à lui, produit l'identité additive 0." },
        { value: "L'inverse multiplicatif annule le nombre en donnant 0.", true: false, explanation: "L'inverse multiplicatif donne 1, pas 0. a × (1/a) = 1. C'est l'identité multiplicative qui est 1." },
        { value: "0 est la seule exception à la propriété d'inverse multiplicatif.", true: true, explanation: "Tous les réels sauf 0 ont un réciproque. 0 est exclu car 1/0 n'est pas défini." }
      ]
    }
  },
  answeredQuestions: {
    1: { name: "Identité additive", questions: [] },
    2: { name: "Identité multiplicative", questions: [] },
    3: { name: "Portée des propriétés d'identité", questions: [] },
    4: { name: "Inverse additif", questions: [] },
    5: { name: "Inverse multiplicatif", questions: [] },
    6: { name: "Confusions opposé / réciproque", questions: [] },
    7: { name: "Pièges fréquents", questions: [] },
    8: { name: "Révisions globales", questions: [] }
  }
},
     {
  type: ELEMENT_TYPE.challenge,
  id: "challenge-statistiques-01",
  name: "Défi Statistiques et Pourcentages",
  topScore: "0",
  questionBlocks: {
    1: {
      name: "Définitions fondamentales",
      questions: [
        { value: "Moyenne : somme divisée par le nombre total.", true: true, explanation: "C'est la définition exacte de la moyenne arithmétique : le total divisé par l'effectif." },
        { value: "Médiane : valeur centrale des données ordonnées.", true: true, explanation: "La médiane est le point milieu qui sépare une série ordonnée en deux groupes égaux." },
        { value: "Pourcentage : proportion sur 10.", true: false, explanation: "Un pourcentage est une proportion calculée sur une base de 100, pas de 10." },
        { value: "Mode : valeur la plus fréquente.", true: true, explanation: "Le mode correspond à la valeur qui possède le plus grand effectif dans une série." },
        { value: "Étendue : plus grande valeur moins la plus petite.", true: true, explanation: "L'étendue mesure l'écart total entre les deux extrêmes d'une série de données." }
      ]
    },
    2: {
      name: "Règles des effectifs pairs et impairs",
      questions: [
        { value: "Médiane (nombre impair) : valeur du milieu.", true: true, explanation: "Avec un effectif impair, la médiane correspond précisément à la valeur située à la position centrale." },
        { value: "Médiane (nombre pair) : moyenne des valeurs centrales.", true: true, explanation: "Avec un effectif pair, on calcule la moyenne entre les deux valeurs situées au centre pour obtenir la médiane." },
        { value: "Moyenne : différence entre la plus grande et petite valeur.", true: false, explanation: "Cette définition correspond à l'étendue, pas à la moyenne." },
        { value: "Pourcentage : proportion sur 100.", true: true, explanation: "Le mot 'pour cent' signifie littéralement une fraction de cent." },
        { value: "Étendue : donne une idée de la dispersion.", true: true, explanation: "Bien que simple, l'étendue est le premier indicateur pour voir comment les données sont étalées." }
      ]
    },
    3: {
      name: "Utilité et calculs",
      questions: [
        { value: "Pourcentages : comparent des fractions de quantité.", true: true, explanation: "Ils permettent de mettre sur une même base (100) des quantités initialement différentes pour les comparer." },
        { value: "Pourcentage : se calcule en multipliant par 100.", true: true, explanation: "Le passage d'un ratio décimal au pourcentage se fait par une multiplication par 100." },
        { value: "Mode : se calcule en divisant la somme totale.", true: false, explanation: "C'est le calcul de la moyenne. Le mode se trouve par observation des fréquences." },
        { value: "Moyenne arithmétique : somme de toutes les valeurs divisée.", true: true, explanation: "C'est la procédure standard pour trouver la valeur moyenne d'un ensemble." },
        { value: "Étendue : valeur centrale des données.", true: false, explanation: "La valeur centrale est la médiane. L'étendue est une mesure de l'écart entre les extrêmes." }
      ]
    },
    4: {
      name: "Pièges fréquents",
      questions: [
        { value: "Médiane : valeur la plus fréquente.", true: false, explanation: "La valeur la plus fréquente est le mode. La médiane est la valeur de position centrale." },
        { value: "Étendue : somme de toutes les valeurs.", true: false, explanation: "L'étendue est une différence (Max - Min), pas une somme." },
        { value: "Nombre pair : la médiane moyenne les deux centres.", true: true, explanation: "C'est la méthode conventionnelle lorsqu'il n'y a pas de valeur centrale unique." },
        { value: "Pourcentage : exprime une proportion sur 100.", true: true, explanation: "C'est la définition fondamentale utilisée en mathématiques et en statistiques." },
        { value: "Mode : valeur du milieu d'un nombre impair.", true: false, explanation: "C'est la médiane qui occupe cette position. Le mode peut être n'importe quelle valeur récurrente." }
      ]
    },
    5: {
      name: "Confusions courantes",
      questions: [
        { value: "Pourcentage : proportion sur 1000.", true: false, explanation: "Une proportion sur 1000 est un 'pour mille' (‰), pas un pourcentage." },
        { value: "Nombre impair : la moyenne est au milieu.", true: false, explanation: "La position centrale appartient à la médiane. La moyenne dépend de la valeur numérique de tous les éléments." },
        { value: "Étendue : écart entre la plus grande et la plus petite valeur.", true: true, explanation: "C'est la mesure de la largeur totale de l'éventail des données." },
        { value: "Valeur centrale des données ordonnées : c'est la médiane.", true: true, explanation: "Une fois les données triées, la valeur du milieu est bien la médiane." },
        { value: "Mode : somme divisée par le nombre total.", true: false, explanation: "Cette opération définit la moyenne arithmétique." }
      ]
    },
    6: {
      name: "Proportions et partages",
      questions: [
        { value: "Médiane : compare des fractions de quantité.", true: false, explanation: "C'est le rôle des pourcentages. La médiane indique une position de partage." },
        { value: "Nombre pair : l'étendue est la moyenne des centres.", true: false, explanation: "Ceci est la méthode pour trouver la médiane d'une série paire." },
        { value: "La valeur apparaissant le plus est le mode.", true: true, explanation: "C'est la définition même du caractère modal d'une série statistique." },
        { value: "Proportion sur 100 : c'est un pourcentage.", true: true, explanation: "C'est la définition standard d'un taux de pourcentage." },
        { value: "Moyenne : somme totale divisée par le nombre.", true: true, explanation: "Formule classique de la moyenne de n'importe quel groupe de nombres." }
      ]
    },
    7: {
      name: "Dispersion et positions",
      questions: [
        { value: "Étendue : se calcule en multipliant par 100.", true: false, explanation: "La multiplication par 100 sert au calcul du pourcentage, pas de l'étendue." },
        { value: "Dispersion des données : indiquée par l'étendue.", true: true, explanation: "L'étendue est l'indicateur de dispersion le plus simple à calculer." },
        { value: "Nombre impair : l'étendue est au milieu.", true: false, explanation: "L'étendue n'est pas une position mais une distance. C'est la médiane qui est au milieu." },
        { value: "Valeur du milieu (impair) : c'est la médiane.", true: true, explanation: "Définition structurelle de la médiane pour une série à effectif impair." },
        { value: "Mode : exprime une proportion sur 100.", true: false, explanation: "Le mode est une valeur d'observation, pas un ratio de proportion." }
      ]
    },
    8: {
      name: "Précisions sur la dispersion",
      questions: [
        { value: "Moyenne : indique la dispersion des données.", true: false, explanation: "La moyenne est un indicateur de tendance centrale, pas de dispersion." },
        { value: "Médiane : nécessite des données ordonnées.", true: true, explanation: "On ne peut pas identifier le milieu d'une série si les données ne sont pas triées." },
        { value: "Mode : différence entre la plus grande et petite valeur.", true: false, explanation: "Ceci définit l'étendue." },
        { value: "Pourcentage : proportion sur 50.", true: false, explanation: "Le pourcentage se réfère toujours à une base de 100." },
        { value: "Moyenne arithmétique : somme divisée par le nombre d'éléments.", true: true, explanation: "C'est la procédure correcte pour obtenir la valeur moyenne d'un ensemble." }
      ]
    },
    9: {
      name: "Révisions globales",
      questions: [
        { value: "Nombre pair : le mode est la moyenne des centres.", true: false, explanation: "C'est la médiane qui se calcule ainsi. Le mode reste la valeur la plus fréquente." },
        { value: "Comparer des fractions : utilité des pourcentages.", true: true, explanation: "Leur base commune de 100 facilite grandement la comparaison entre différents groupes." },
        { value: "Étendue : valeur la plus fréquente.", true: false, explanation: "La valeur la plus fréquente est le mode. L'étendue est la plage de valeurs (Max-Min)." },
        { value: "Médiane : calculable sans ordonner les données.", true: false, explanation: "L'ordre est indispensable pour identifier physiquement ou mathématiquement le centre." },
        { value: "Fraction multipliée par 100 : donne souvent un pourcentage.", true: true, explanation: "C'est la transformation classique d'un ratio en forme de pourcentage." }
      ]
    }
  },
  answeredQuestions: {
    1: { name: "Définitions fondamentales", questions: [] },
    2: { name: "Règles des effectifs pairs et impairs", questions: [] },
    3: { name: "Utilité et calculs", questions: [] },
    4: { name: "Pièges fréquents", questions: [] },
    5: { name: "Confusions courantes", questions: [] },
    6: { name: "Proportions et partages", questions: [] },
    7: { name: "Dispersion et positions", questions: [] },
    8: { name: "Précisions sur la dispersion", questions: [] },
    9: { name: "Révisions globales", questions: [] }
  }
},
  


        {type: ELEMENT_TYPE.form, id: GOLEM_IDS.golem2.toString(), questionIndex: 0, formBlocks: [
      {
       questionBlockType: questionBlockType.REGULAR_QUESTION, question:
      "combien fait 10X4",
       answer: "40",
       validated: false
     },
     {
      questionBlockType: questionBlockType.QCM, 
      question: "laquelle de ces affirmations est correcte?",
      answers: [],
      pickedAnswerIndex: 0,
      validated: false
     },
    ]}, 
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,

  {
  type: ELEMENT_TYPE.challenge,
  id: "challenge-statistiques-01",
  name: "Défi Statistiques et Pourcentages",
  topScore: "0",
  questionBlocks: {
    1: {
      name: "Définitions fondamentales",
      questions: [
        { value: "Moyenne : somme divisée par le nombre total.", true: true, explanation: "C'est la définition exacte de la moyenne arithmétique : le total divisé par l'effectif." },
        { value: "Médiane : valeur centrale des données ordonnées.", true: true, explanation: "La médiane est le point milieu qui sépare une série ordonnée en deux groupes égaux." },
        { value: "Pourcentage : proportion sur 10.", true: false, explanation: "Un pourcentage est une proportion calculée sur une base de 100, pas de 10." },
        { value: "Mode : valeur la plus fréquente.", true: true, explanation: "Le mode correspond à la valeur qui possède le plus grand effectif dans une série." },
        { value: "Étendue : plus grande valeur moins la plus petite.", true: true, explanation: "L'étendue mesure l'écart total entre les deux extrêmes d'une série de données." }
      ]
    },
    2: {
      name: "Règles des effectifs pairs et impairs",
      questions: [
        { value: "Médiane (nombre impair) : valeur du milieu.", true: true, explanation: "Avec un effectif impair, la médiane correspond précisément à la valeur située à la position centrale." },
        { value: "Médiane (nombre pair) : moyenne des valeurs centrales.", true: true, explanation: "Avec un effectif pair, on calcule la moyenne entre les deux valeurs situées au centre pour obtenir la médiane." },
        { value: "Moyenne : différence entre la plus grande et petite valeur.", true: false, explanation: "Cette définition correspond à l'étendue, pas à la moyenne." },
        { value: "Pourcentage : proportion sur 100.", true: true, explanation: "Le mot 'pour cent' signifie littéralement une fraction de cent." },
        { value: "Étendue : donne une idée de la dispersion.", true: true, explanation: "Bien que simple, l'étendue est le premier indicateur pour voir comment les données sont étalées." }
      ]
    },
    3: {
      name: "Utilité et calculs",
      questions: [
        { value: "Pourcentages : comparent des fractions de quantité.", true: true, explanation: "Ils permettent de mettre sur une même base (100) des quantités initialement différentes pour les comparer." },
        { value: "Pourcentage : se calcule en multipliant par 100.", true: true, explanation: "Le passage d'un ratio décimal au pourcentage se fait par une multiplication par 100." },
        { value: "Mode : se calcule en divisant la somme totale.", true: false, explanation: "C'est le calcul de la moyenne. Le mode se trouve par observation des fréquences." },
        { value: "Moyenne arithmétique : somme de toutes les valeurs divisée.", true: true, explanation: "C'est la procédure standard pour trouver la valeur moyenne d'un ensemble." },
        { value: "Étendue : valeur centrale des données.", true: false, explanation: "La valeur centrale est la médiane. L'étendue est une mesure de l'écart entre les extrêmes." }
      ]
    },
    4: {
      name: "Pièges fréquents",
      questions: [
        { value: "Médiane : valeur la plus fréquente.", true: false, explanation: "La valeur la plus fréquente est le mode. La médiane est la valeur de position centrale." },
        { value: "Étendue : somme de toutes les valeurs.", true: false, explanation: "L'étendue est une différence (Max - Min), pas une somme." },
        { value: "Nombre pair : la médiane moyenne les deux centres.", true: true, explanation: "C'est la méthode conventionnelle lorsqu'il n'y a pas de valeur centrale unique." },
        { value: "Pourcentage : exprime une proportion sur 100.", true: true, explanation: "C'est la définition fondamentale utilisée en mathématiques et en statistiques." },
        { value: "Mode : valeur du milieu d'un nombre impair.", true: false, explanation: "C'est la médiane qui occupe cette position. Le mode peut être n'importe quelle valeur récurrente." }
      ]
    },
    5: {
      name: "Confusions courantes",
      questions: [
        { value: "Pourcentage : proportion sur 1000.", true: false, explanation: "Une proportion sur 1000 est un 'pour mille' (‰), pas un pourcentage." },
        { value: "Nombre impair : la moyenne est au milieu.", true: false, explanation: "La position centrale appartient à la médiane. La moyenne dépend de la valeur numérique de tous les éléments." },
        { value: "Étendue : écart entre la plus grande et la plus petite valeur.", true: true, explanation: "C'est la mesure de la largeur totale de l'éventail des données." },
        { value: "Valeur centrale des données ordonnées : c'est la médiane.", true: true, explanation: "Une fois les données triées, la valeur du milieu est bien la médiane." },
        { value: "Mode : somme divisée par le nombre total.", true: false, explanation: "Cette opération définit la moyenne arithmétique." }
      ]
    },
    6: {
      name: "Proportions et partages",
      questions: [
        { value: "Médiane : compare des fractions de quantité.", true: false, explanation: "C'est le rôle des pourcentages. La médiane indique une position de partage." },
        { value: "Nombre pair : l'étendue est la moyenne des centres.", true: false, explanation: "Ceci est la méthode pour trouver la médiane d'une série paire." },
        { value: "La valeur apparaissant le plus est le mode.", true: true, explanation: "C'est la définition même du caractère modal d'une série statistique." },
        { value: "Proportion sur 100 : c'est un pourcentage.", true: true, explanation: "C'est la définition standard d'un taux de pourcentage." },
        { value: "Moyenne : somme totale divisée par le nombre.", true: true, explanation: "Formule classique de la moyenne de n'importe quel groupe de nombres." }
      ]
    },
    7: {
      name: "Dispersion et positions",
      questions: [
        { value: "Étendue : se calcule en multipliant par 100.", true: false, explanation: "La multiplication par 100 sert au calcul du pourcentage, pas de l'étendue." },
        { value: "Dispersion des données : indiquée par l'étendue.", true: true, explanation: "L'étendue est l'indicateur de dispersion le plus simple à calculer." },
        { value: "Nombre impair : l'étendue est au milieu.", true: false, explanation: "L'étendue n'est pas une position mais une distance. C'est la médiane qui est au milieu." },
        { value: "Valeur du milieu (impair) : c'est la médiane.", true: true, explanation: "Définition structurelle de la médiane pour une série à effectif impair." },
        { value: "Mode : exprime une proportion sur 100.", true: false, explanation: "Le mode est une valeur d'observation, pas un ratio de proportion." }
      ]
    },
    8: {
      name: "Précisions sur la dispersion",
      questions: [
        { value: "Moyenne : indique la dispersion des données.", true: false, explanation: "La moyenne est un indicateur de tendance centrale, pas de dispersion." },
        { value: "Médiane : nécessite des données ordonnées.", true: true, explanation: "On ne peut pas identifier le milieu d'une série si les données ne sont pas triées." },
        { value: "Mode : différence entre la plus grande et petite valeur.", true: false, explanation: "Ceci définit l'étendue." },
        { value: "Pourcentage : proportion sur 50.", true: false, explanation: "Le pourcentage se réfère toujours à une base de 100." },
        { value: "Moyenne arithmétique : somme divisée par le nombre d'éléments.", true: true, explanation: "C'est la procédure correcte pour obtenir la valeur moyenne d'un ensemble." }
      ]
    },
    9: {
      name: "Révisions globales",
      questions: [
        { value: "Nombre pair : le mode est la moyenne des centres.", true: false, explanation: "C'est la médiane qui se calcule ainsi. Le mode reste la valeur la plus fréquente." },
        { value: "Comparer des fractions : utilité des pourcentages.", true: true, explanation: "Leur base commune de 100 facilite grandement la comparaison entre différents groupes." },
        { value: "Étendue : valeur la plus fréquente.", true: false, explanation: "La valeur la plus fréquente est le mode. L'étendue est la plage de valeurs (Max-Min)." },
        { value: "Médiane : calculable sans ordonner les données.", true: false, explanation: "L'ordre est indispensable pour identifier physiquement ou mathématiquement le centre." },
        { value: "Fraction multipliée par 100 : donne souvent un pourcentage.", true: true, explanation: "C'est la transformation classique d'un ratio en forme de pourcentage." }
      ]
    }
  },
  answeredQuestions: {
    1: { name: "Définitions fondamentales", questions: [] },
    2: { name: "Règles des effectifs pairs et impairs", questions: [] },
    3: { name: "Utilité et calculs", questions: [] },
    4: { name: "Pièges fréquents", questions: [] },
    5: { name: "Confusions courantes", questions: [] },
    6: { name: "Proportions et partages", questions: [] },
    7: { name: "Dispersion et positions", questions: [] },
    8: { name: "Précisions sur la dispersion", questions: [] },
    9: { name: "Révisions globales", questions: [] }
  }
},
  
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,


    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    null,
    null,
    null,
    null,
    {type: ELEMENT_TYPE.form, id: GOLEM_IDS.golem2.toString(), questionIndex: 0, formBlocks: [
      {
       questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 100+100",
       answer: "200",
       validated: false
     },
     {
      questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 23+23",
      answer: "46",
      validated: false
     },
    ]},
    null,
    null,
    null,
    {type: ELEMENT_TYPE.form, id: GOLEM_IDS.golem2.toString(), questionIndex: 0, formBlocks: [
      {
       questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 1+1",
       answer: "2",
       validated: false
     },
     {
      questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 2+2",
      answer: "4",
      validated: false
     },
    ]},
    null,
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    null,
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},

    {type: ELEMENT_TYPE.form, id: GOLEM_IDS.golem2.toString(), questionIndex: 0, formBlocks: [
      {
       questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 1+1",
       answer: "2",
       validated: false
     },
     {
      questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 2+2",
      answer: "4",
      validated: false
     },
    ]},
    null,
    null,
    null,
    
    {type: ELEMENT_TYPE.form, id: GOLEM_IDS.golem2.toString(), questionIndex: 0, formBlocks: [
      {
       questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 1+1",
       answer: "2",
       validated: false
     },
     {
      questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 2+2",
      answer: "4",
      validated: false
     },
    ]},
    null,
    null,
    null,
    {type: ELEMENT_TYPE.form, id: GOLEM_IDS.golem2.toString(), questionIndex: 0, formBlocks: [
      {
       questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 1+1",
       answer: "2",
       validated: false
     },
     {
      questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 2+2",
      answer: "4",
      validated: false
     },
    ]},
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null, 
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null, 
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    null,   
    null,
    null,
    null,
    {type: ELEMENT_TYPE.form, id: GOLEM_IDS.golem2.toString(), questionIndex: 0, formBlocks: [
      {
       questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 1+1",
       answer: "2",
       validated: false
     },
     {
      questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 2+2",
      answer: "4",
      validated: false
     },
    ]},    
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,  
    null,
    null,
    null,
    null,  
    null,
    null,
    null,
    null,
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    {type: ELEMENT_TYPE.character, id: "06", name: CHARACTER_ELEMENTS_NAMES.elves_and_dragon},
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    {type: ELEMENT_TYPE.character, id: "02", name: CHARACTER_ELEMENTS_NAMES.golem_master},
    null,
    null,
    {type: ELEMENT_TYPE.character, id: "02", name: CHARACTER_ELEMENTS_NAMES.golem_master},
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    {type: ELEMENT_TYPE.character, id: "02", name: CHARACTER_ELEMENTS_NAMES.golem_master},
    {type: ELEMENT_TYPE.form, id: GOLEM_IDS.golem2.toString(), questionIndex: 0, formBlocks: [
      {
       questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 1+1",
       answer: "2",
       validated: false
     },
     {
      questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 2+2",
      answer: "4",
      validated: false
     },
    ]},
    null,
    null,
    {type: ELEMENT_TYPE.form, id: GOLEM_IDS.golem2.toString(), questionIndex: 0, formBlocks: [
      {
       questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 1+1",
       answer: "2",
       validated: false
     },
     {
      questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 2+2",
      answer: "4",
      validated: false
     },
    ]},
    null,
    null,
    {type: ELEMENT_TYPE.character, id: "02", name: CHARACTER_ELEMENTS_NAMES.mountain_god},
    {type: ELEMENT_TYPE.character, id: "02", name: CHARACTER_ELEMENTS_NAMES.golem_master},
    {type: ELEMENT_TYPE.form, id: "1234ER", questionIndex: 0, formBlocks: [
      {
       questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 1+1",
       answer: "2",
       validated: false
      },
      {
       questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 2+2",
       answer: "4",
       validated: false
      },
    ]},
    {type: ELEMENT_TYPE.challenge, topScore: "D", id: "677e814577322467895fd15c"},
    {type: ELEMENT_TYPE.challenge, topScore: "D", id: "677e814577322467895fd17e"},  
    {type: ELEMENT_TYPE.form, id: "04", questionIndex: 0, formBlocks: [
      {
       questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 1+1",
       answer: "2",
       validated: false
      },
      {
       questionBlockType: questionBlockType.REGULAR_QUESTION, question:
"combien fait 2+2",
       answer: "4",
       validated: false
      },
    ]},
    {type: ELEMENT_TYPE.challenge, topScore: "D", id: "677e814577322467895fd1a2"},
    {type: ELEMENT_TYPE.challenge, topScore: "D", id: "677e814577322467895fd1c6"},
    {type: ELEMENT_TYPE.challenge, topScore: "D", id: "677e814577322467895fd1ea"},
    {type: ELEMENT_TYPE.challenge, topScore: "D", id: "677e814577322467895fd1fa"},
    {type: ELEMENT_TYPE.challenge, topScore: "D", id: "677e814577322467895fd20a"},
    {type: ELEMENT_TYPE.challenge, topScore: "D", id: "677e814577322467895fd21a"},
    {type: ELEMENT_TYPE.challenge, topScore: "D", id: "677e814577322467895fd22a"},
    {type: ELEMENT_TYPE.challenge, topScore: "D", id: "677e814577322467895fd23a"},
  ],  
  elementsOnScreen: [],
  subBlockContainers: [
    {
      /*

       enum SubBlockContainerAnimations {
         IDLE,
         RUN,
         WALK_AND_IDLE
       }

       enum MapMode {
         visit,
         fight
       }
         
      
       images : [
         {
           src:
           zIndex: 
           animations: SubBlockContainerAnimation,
           mode: MapMode
         },

         {
         }
       ]

       const createAndLaunchMovePlusIdleAnimationSet = (character) => {
          
         //

         //La procedure

         currentAnimations

         nextAnimation

         trigger
       
         //procesus, on check on check on check

         launchAnimations(animationArray){
            animationArray.forEach(launchAnimation(animationArray));
         }

         if(nextAnimationShouldBeLaunched){
            interuptCurrentAnimationArray(// ca peut être un subSet en fait)
         }

         interruptCurrentAnimations = (animations) => {
            animations.forEach(
               interuptAnimation(animation);
            )
         }

         cont nextAnimationShouldBeLaunched = ( //necessité de passer des paramètres, potentiellement) => {
           return true/false; //tout simplement
         }

       }

        const registerSubBlockCharacters = () => {

          const newUuid = genereateNewUuid();

          const subBlockCharacterAnimationSet = createMovePlusIdleAnimationSet(character);

          currentBlock.subBlockCharactersAnimationSetsList.add(newUuid, subBlockCharacterAnimationSet);


        
        }
 

      */

    }

  ],


  elementsCreationBlocked: false,
  startIndex: 0,
  endIndex: 0,
  currentIndex: 0,
  heroMode: HERO_MODES.normal
};

const persistedMapSlice = createSlice({
  name: 'map',
  initialState,
  reducers: {
    setElements: (state, action: PayloadAction<MapState>) => {
      state.elements = action.payload.elements;
    },
    setEndIndex: (state, action: PayloadAction<number>) => {
      state.endIndex = action.payload;
    },
    increaseEndIndex: (state) => {
      state.endIndex++;
    },
    decreaseEndIndex: (state) => {
       state.endIndex--;
    },
    setStartIndex: (state, action: PayloadAction<number>) => {
      state.startIndex = action.payload;
    },
    increaseStartIndex: (state) => {
      state.startIndex++;
    },
    decreaseStartIndex: (state) => {
      state.startIndex--;
    },
    updateCurrentIndex: (state, action: PayloadAction<number>) => {
      state.currentIndex = action.payload;
    },
    addElementOnScreen: (state, action: PayloadAction<number>) => {
      const elementIndex = action.payload;
      if(elementIndex > state.elements.length - 1 || elementIndex < 0){
        return;
      }
      const elementToAdd = state.elements[elementIndex];
      if(!elementToAdd){
        return;
      }
      state.elementsOnScreen.push();
    },
    setElementsCreationBlocked: (state, action: PayloadAction<boolean>) => {
      state.elementsCreationBlocked = action.payload;
    } ,
    // This function removes an element from the elementsOnScreen array based on its index
    removeElementFromElementsOnScreen: (state, action: PayloadAction<number>) => {
      const removedElementIndex = action.payload;

      if(removedElementIndex > state.elementsOnScreen.length - 1 || removedElementIndex < 0){
        return;
      }
      state.elementsOnScreen.splice(removedElementIndex, 1);
    },
    setHeroMode: (state, action: PayloadAction<HERO_MODES>) => {
      state.heroMode = action.payload;
    },
    increaseQuestionIndex: (state, action: PayloadAction<string>) => {
      const elementId = action.payload;
      const element = state.elements.find(el => el?.id === elementId);
      if (
        element &&
        element.type === ELEMENT_TYPE.form &&
        typeof (element as any).questionIndex === "number" &&
        Array.isArray((element as any).formBlocks) &&
        (element as any).questionIndex < (element as any).formBlocks.length - 1
      ) {
        console.log((element as { questionIndex: number }).questionIndex);
        (element as { questionIndex: number }).questionIndex++;
        console.log("after >");
        console.log((element as { questionIndex: number }).questionIndex);
      } else {
        alert("nope");
      }
    },
  },
});

export const { setElements, increaseEndIndex, increaseQuestionIndex, decreaseEndIndex, increaseStartIndex, decreaseStartIndex, updateCurrentIndex, addElementOnScreen, removeElementFromElementsOnScreen, setEndIndex, setStartIndex, setHeroMode, setElementsCreationBlocked } = persistedMapSlice.actions;
export default persistedMapSlice.reducer;
