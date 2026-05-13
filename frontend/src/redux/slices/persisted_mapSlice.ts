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
  id: "challenge-addition-entiers-01",
  name: "Défi Addition de nombres entiers",
  topScore: "0",
  questionBlocks: {
    1: {
      name: "Prérequis > Nombres entiers > Challenge 2 > Niveau 1 /4 : Vocabulaire de l'addition",
      questions: [
        { value: "Le résultat d'une addition s'appelle une somme.", true: true, explanation: "Dans a + b = c, c est appelé la somme. C'est le terme standard pour désigner le résultat d'une addition." },
        { value: "Dans 5 + 2, les nombres 5 et 2 s'appellent des facteurs.", true: false, explanation: "5 et 2 sont des termes (ou addends en anglais), pas des facteurs. Les facteurs appartiennent à la multiplication." },
        { value: "Le signe + se lit « plus ».", true: true, explanation: "Le symbole + est le signe de l'addition et se lit « plus » : 5 + 2 se lit « cinq plus deux »." },
        { value: "« La somme de 13 et 18 » est une façon de dire 13 + 18.", true: true, explanation: "« La somme de a et b » est la traduction en mots de l'expression mathématique a + b." },
        { value: "« 250 de plus que 599 » se traduit par 599 − 250.", true: false, explanation: "« a de plus que b » signifie qu'on ajoute : 250 + 599. Ce n'est pas une soustraction." }
      ]
    },
    2: {
      name: "Prérequis > Nombres entiers > Challenge 2 > Niveau 2 /4 : Propriété de commutativité",
      questions: [
        { value: "L'addition est commutative : a + b = b + a.", true: true, explanation: "La commutativité signifie que l'ordre des termes ne change pas la somme : 5 + 3 = 3 + 5 = 8." },
        { value: "La commutativité s'applique aussi à la soustraction.", true: false, explanation: "La soustraction n'est pas commutative : 5 − 3 ≠ 3 − 5. Seule l'addition (et la multiplication) est commutative." },
        { value: "8 + 3 = 3 + 8 est un exemple de commutativité.", true: true, explanation: "Oui, inverser l'ordre des termes sans changer la somme illustre exactement la propriété de commutativité." }
      ]
    },
    3: {
      name: "Prérequis > Nombres entiers > Challenge 2 > Niveau 3 /4 : Propriété d'identité additive",
      questions: [
        { value: "Ajouter 0 à un nombre ne change pas ce nombre.", true: true, explanation: "C'est la propriété d'identité additive : a + 0 = a pour tout entier a." },
        { value: "0 + 13 = 13 et 13 + 0 = 13 sont tous les deux vrais.", true: true, explanation: "La commutativité garantit que les deux sens donnent le même résultat. L'identité additive fonctionne dans les deux sens." },
        { value: "L'élément identité de l'addition est 1.", true: false, explanation: "L'élément neutre de l'addition est 0, pas 1. C'est 1 qui est l'élément neutre de la multiplication." }
      ]
    },
    4: {
      name: "Prérequis > Nombres entiers > Challenge 2 > Niveau 4 /4 : Traduction phrases → notation",
      questions: [
        { value: "« Augmenté de » indique une addition.", true: true, explanation: "« 68 augmenté de 25 » se traduit par 68 + 25. C'est une des formulations courantes pour désigner l'addition." },
        { value: "« Le total de » indique une addition.", true: true, explanation: "« Le total de 628 et 77 » se traduit par 628 + 77. « Total » est synonyme de somme." },
        { value: "« Ajouté à » indique une soustraction.", true: false, explanation: "« 1 482 ajouté à 915 » se traduit par 1 482 + 915. « Ajouté à » est une formulation de l'addition." },
        { value: "« La somme de » et « le total de » signifient la même opération.", true: true, explanation: "Ces deux expressions désignent toutes les deux une addition. Elles sont interchangeables." }
      ]
    },
    5: {
      name: "Prérequis > Nombres entiers > Challenge 2 > Bonus : Sens de l'addition",
      questions: [
        { value: "L'addition permet de combiner deux quantités en une seule.", true: true, explanation: "C'est le sens fondamental de l'addition : réunir des quantités séparées pour obtenir un total." },
        { value: "On peut additionner des nombres dans n'importe quel ordre sans changer le résultat.", true: true, explanation: "C'est la propriété de commutativité : a + b = b + a, l'ordre n'affecte pas la somme." },
        { value: "La somme de deux entiers naturels est toujours un entier naturel.", true: true, explanation: "L'ensemble des entiers naturels est stable par addition : additionner deux entiers naturels donne toujours un entier naturel." }
      ]
    }
  },
  answeredQuestions: {
    1: { name: "Vocabulaire de l'addition", questions: [] },
    2: { name: "Propriété de commutativité", questions: [] },
    3: { name: "Propriété d'identité additive", questions: [] },
    4: { name: "Traduction phrases → notation", questions: [] },
    5: { name: "Sens de l'addition", questions: [] }
  }
},
{
  type: ELEMENT_TYPE.form,
  id: GOLEM_IDS.golem2.toString(),
  questionIndex: 0,
  formBlocks: [
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Quel est l'élément neutre de l'addition ?",
      answer: "0",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Dans 579 601, quel chiffre est à la position des milliers ?",
      answer: "9",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Dans 398 127, quel chiffre est à la position des centaines ?",
      answer: "1",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Arrondis 386 à la dizaine près.",
      answer: "390",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Arrondis 2 931 à la dizaine près.",
      answer: "2930",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Arrondis 13 748 à la centaine près.",
      answer: "13700",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Arrondis 163 584 au millier près.",
      answer: "164000",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Écris en chiffres : « cinq mille neuf cent deux ».",
      answer: "5902",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Écris en chiffres : « soixante-quatre mille cent quinze ».",
      answer: "64115",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Arrondis 2 718 782 au million près.",
      answer: "3000000",
      validated: false
    }
  ]
},
    null,
    null,
    null,
    null,
    {
  type: ELEMENT_TYPE.challenge,
  id: "challenge-nombres-entiers-01",
  name: "Défi Nombres entiers",
  topScore: "0",
  questionBlocks: {
    1: {
      name: "Prérequis > Nombres entiers > Challenge 1 > Niveau 1 /4 : Nombres de comptage et entiers naturels",
      questions: [
        { value: "0 est un entier naturel.", true: true, explanation: "Les entiers naturels incluent 0, 1, 2, 3… Le 0 fait bien partie de cet ensemble." },
        { value: "0 est un nombre de comptage.", true: false, explanation: "Les nombres de comptage commencent à 1 : 1, 2, 3… Le 0 en est exclu." },
        { value: "1/3 est un entier naturel.", true: false, explanation: "1/3 est une fraction, pas un entier. Les entiers naturels sont 0, 1, 2, 3… sans fractions ni décimaux." }
      ]
    },
    2: {
      name: "Prérequis > Nombres entiers > Challenge 1 > Niveau 2 /4 : Identifier entiers naturels dans une liste",
      questions: [
        { value: "Dans la liste {0, 4/9, 5, 8, 1, 125}, les nombres de comptage sont 5, 8, 1 et 125.", true: true, explanation: "Le 0 est exclu des nombres de comptage. 4/9 est une fraction. Les quatre entiers strictement positifs sont bien les nombres de comptage." },
        { value: "Dans la liste {0, 1/10, 3, 20.5, 300}, les entiers naturels sont 0, 3 et 300.", true: true, explanation: "1/10 est une fraction et 20.5 est un décimal. Seuls 0, 3 et 300 sont des entiers naturels." },
        { value: "Dans la liste {0, 3.9, 50, 221}, tous les éléments sont des entiers naturels.", true: false, explanation: "3.9 est un nombre décimal, pas un entier. Les entiers naturels de cette liste sont uniquement 0, 50 et 221." }
      ]
    },
    3: {
      name: "Prérequis > Nombres entiers > Challenge 1 > Niveau 3 /4 : Valeur de position",
      questions: [
        { value: "Dans 579 601, le chiffre 9 est à la position des milliers.", true: true, explanation: "En lisant de droite à gauche : 1 (unités), 0 (dizaines), 6 (centaines), 9 (milliers). Le 9 est bien à la position des milliers." },
        { value: "Dans 398 127, le chiffre 1 est à la position des dizaines.", true: false, explanation: "En décomposant 398 127 : 3 (cent-milliers), 9 (dix-milliers), 8 (milliers), 1 (centaines), 2 (dizaines), 7 (unités). Le 1 est aux centaines, pas aux dizaines." },
        { value: "Dans 56 304 379, le chiffre 4 est à la position des milliers.", true: true, explanation: "En décomposant de droite à gauche : 9 (unités), 7 (dizaines), 3 (centaines), 4 (milliers). Le 4 est bien à la position des milliers." }
      ]
    },
    4: {
      name: "Prérequis > Nombres entiers > Challenge 1 > Niveau 4 /4 : Lire et écrire les grands nombres",
      questions: [
        { value: "1 078 s'écrit « mille soixante-dix-huit ».", true: true, explanation: "1 078 = 1 millier + 0 centaine + 7 dizaines + 8 unités = mille soixante-dix-huit." },
        { value: "364 510 s'écrit « trois cent soixante-quatre mille cinq cents ».", true: false, explanation: "364 510 = trois cent soixante-quatre mille cinq cent dix. Il ne faut pas oublier le « dix » final." },
        { value: "« trente-cinq mille neuf cent soixante-quinze » s'écrit 35 975.", true: true, explanation: "35 milliers + 9 centaines + 7 dizaines + 5 unités = 35 975." },
        { value: "« soixante-quatre mille cent quinze » s'écrit 64 115.", true: true, explanation: "64 milliers + 1 centaine + 1 dizaine + 5 unités = 64 115." }
      ]
    },
    5: {
      name: "Prérequis > Nombres entiers > Challenge 1 > Bonus 1 : Arrondir à la dizaine près",
      questions: [
        { value: "386 arrondi à la dizaine près donne 390.", true: true, explanation: "Le chiffre des unités est 6 ≥ 5, donc on arrondit à la dizaine supérieure : 390." },
        { value: "2 931 arrondi à la dizaine près donne 2 940.", true: false, explanation: "Le chiffre des unités est 1 < 5, donc on arrondit à la dizaine inférieure : 2 930, pas 2 940." },
        { value: "5 647 arrondi à la dizaine près donne 5 650.", true: true, explanation: "Le chiffre des unités est 7 ≥ 5, donc on arrondit à la dizaine supérieure : 5 650." }
      ]
    },
    6: {
      name: "Prérequis > Nombres entiers > Challenge 1 > Bonus 2 : Arrondir à la centaine et au millier près",
      questions: [
        { value: "13 748 arrondi à la centaine près donne 13 700.", true: true, explanation: "Le chiffre des dizaines est 4 < 5, donc on arrondit à la centaine inférieure : 13 700." },
        { value: "163 584 arrondi au millier près donne 163 000.", true: false, explanation: "Le chiffre des centaines est 5 ≥ 5, donc on arrondit au millier supérieur : 164 000, pas 163 000." },
        { value: "2 795 arrondi au millier près donne 3 000.", true: true, explanation: "Le chiffre des centaines est 7 ≥ 5, donc on arrondit au millier supérieur : 3 000." }
      ]
    },
    7: {
      name: "Prérequis > Nombres entiers > Challenge 1 > Bonus 3 : Maths du quotidien",
      questions: [
        { value: "Un chèque de 24 493 € s'écrit « vingt-quatre mille quatre cent quatre-vingt-treize euros ».", true: true, explanation: "24 493 = 24 milliers + 4 centaines + 9 dizaines + 3 unités = vingt-quatre mille quatre cent quatre-vingt-treize." },
        { value: "La population de Chicago (2 718 782) arrondie au million près donne 3 000 000.", true: true, explanation: "Le chiffre des cent-milliers est 7 ≥ 5, donc on arrondit au million supérieur : 3 000 000." },
        { value: "La population de la Chine (1 355 693 544) arrondie aux cent millions donne 1 400 000 000.", true: true, explanation: "Le chiffre des dix-millions est 5 ≥ 5, donc on arrondit au cent-million supérieur : 1 400 000 000." }
      ]
    }
  },
  answeredQuestions: {
    1: { name: "Nombres de comptage et entiers naturels", questions: [] },
    2: { name: "Identifier entiers naturels dans une liste", questions: [] },
    3: { name: "Valeur de position", questions: [] },
    4: { name: "Lire et écrire les grands nombres", questions: [] },
    5: { name: "Arrondir à la dizaine près", questions: [] },
    6: { name: "Arrondir à la centaine et au millier près", questions: [] },
    7: { name: "Maths du quotidien", questions: [] }
  }
}

    ,
    {
  type: ELEMENT_TYPE.challenge,
  id: "challenge-identite-inverse-01",
  name: "Défi Identité et Inversion",
  topScore: "0",
  questionBlocks: {
    1: { 
      name: "Prérequis > Nombres réels > Challenge 8 (identités) > Niveau 1 /5 : Identités additives",
      questions: [
        { value: "a + 0 = a", true: true, explanation: "C'est la définition exacte de la propriété d'identité additive : ajouter 0 à tout nombre réel laisse ce nombre inchangé." },
        { value: "L'identité additive est le nombre 0.", true: true, explanation: "0 est l'unique élément neutre de l'addition : il est le seul nombre qui, ajouté à a, redonne a." },
        { value: "L'identité additive est le nombre 1.", true: false, explanation: "1 est l'identité multiplicative, pas additive. L'élément neutre de l'addition est 0." },
        { value: "(−6) + 0 = −6", true: true, explanation: "La propriété s'applique aussi aux nombres négatifs : ajouter 0 ne change pas la valeur." },
        { value: "a + 0 = 0", true: false, explanation: "a + 0 = a, pas 0. L'identité additive signifie que le nombre reste inchangé, il ne devient pas 0." }
      ]
    },
    2: {
      name: "Prérequis > Nombres réels > Challenge 8 (identités) > Niveau 2 /5 : Identités multiplicatives",
      questions: [
        { value: "a × 1 = a", true: true, explanation: "C'est la définition exacte de la propriété d'identité multiplicative : multiplier par 1 laisse tout nombre inchangé." },
        { value: "L'identité multiplicative est le nombre 1.", true: true, explanation: "1 est l'unique élément neutre de la multiplication : il est le seul nombre qui, multiplié par a, redonne a." },
        { value: "L'identité multiplicative est le nombre 0.", true: false, explanation: "0 est l'identité additive. L'élément neutre de la multiplication est 1." },
        { value: "23 × 1 = 23", true: true, explanation: "La propriété s'applique à tout nombre réel, y compris les grands entiers." },
        { value: "a × 1 = 1", true: false, explanation: "a × 1 = a, pas 1. Multiplier par 1 conserve la valeur du nombre, elle ne devient pas 1." }
      ]
    },
    3: {
      name: "Prérequis > Nombres réels > Challenge 8 (identités) > Niveau 3 /5 : Portée des propriétés d'identité",
      questions: [
        { value: "Ces propriétés s'appliquent à tous les nombres réels.", true: true, explanation: "Il n'existe aucune exception : les identités additive et multiplicative fonctionnent pour absolument tous les réels." },
        { value: "Ces propriétés s'appliquent aussi aux nombres 0 et 1.", true: true, explanation: "0 et 1 ne sont pas des exceptions : 0 + 0 = 0 et 1 × 1 = 1 sont tous les deux valides." },
        { value: "0 + 0 = 0", true: true, explanation: "La propriété d'identité additive appliquée à 0 lui-même : 0 + 0 = 0, ce qui est correct." },
        { value: "1 × 1 = 1", true: true, explanation: "La propriété d'identité multiplicative appliquée à 1 lui-même : 1 × 1 = 1, ce qui est correct." },
        { value: "L'identité additive ne fonctionne pas pour les nombres négatifs.", true: false, explanation: "Faux. La propriété vaut pour tous les réels sans exception, y compris les négatifs : (−5) + 0 = −5." }
      ]
    },
    4: {
      name: "Prérequis > Nombres réels > Challenge 8 (identités) > Niveau 4 /5 : Inverse additif",
      questions: [
        { value: "a + (−a) = 0", true: true, explanation: "C'est la définition de l'inverse additif : l'opposé d'un nombre est celui qui, ajouté à ce nombre, donne 0." },
        { value: "L'inverse additif de −8 est 8.", true: true, explanation: "(−8) + 8 = 0. L'opposé d'un nombre négatif est le nombre positif de même valeur absolue." },
        { value: "L'inverse additif de a est noté −a.", true: true, explanation: "La notation −a désigne l'opposé de a, c'est-à-dire son inverse additif." },
        { value: "L'inverse additif de 5 est 1/5.", true: false, explanation: "1/5 est l'inverse multiplicatif de 5. L'inverse additif (opposé) de 5 est −5." },
        { value: "Tout nombre réel possède un inverse additif.", true: true, explanation: "Pour tout réel a, son opposé −a existe toujours et vérifie a + (−a) = 0, sans aucune exception." }
      ]
    },
    5: {
      name: "Prérequis > Nombres réels > Challenge 8 (identités) > Niveau 5 /5 : Inverse multiplicatif",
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
