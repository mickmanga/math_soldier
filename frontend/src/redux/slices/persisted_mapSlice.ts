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
  id: "challenge-multiples-facteurs-demi-tunnels-nouvelles-valeurs-v5",
  name: "Défi Multiples et Facteurs — Logique et Théorie",
  topScore: "0",
  questionBlocks: {
    "1": {
      "name": "Niveau 4 : Singularités des Premiers et Composés",
      "questions": [
        {
          "value": "Chaque nombre composé ne peut s'écrire que d'une seule façon comme produit de nombres premiers.",
          "true": true,
          "explanation": "Vrai. La factorisation première d'un nombre est toujours unique. (Cours p.152)"
        },
        {
          "value": "Dans un arbre de facteurs, on peut choisir n'importe quelle paire de départ — le résultat final sera toujours le même.",
          "true": true,
          "explanation": "Vrai. Peu importe la paire choisie pour commencer, la factorisation première finale est identique. (Cours p.153)"
        },

        {
          "value": "Dans un arbre de facteurs, on est obligé de commencer par diviser le nombre par 2.",
          "true": false,
          "explanation": "Faux. On peut démarrer avec n'importe quelle paire de facteurs valide. Le résultat final reste identique. (Cours p.153)"
        },
        {
          "value": "Dans un arbre de facteurs, on encercle un nombre uniquement quand il est premier.",
          "true": true,
          "explanation": "Vrai. Un nombre premier signifie que la branche est complète — on l'encercle et on s'arrête. (Cours p.153)"
        },

        {
          "value": "La méthode de l'échelle et la méthode de l'arbre de facteurs donnent toujours le même résultat.",
          "true": true,
          "explanation": "Vrai. Les deux méthodes sont équivalentes et produisent la même factorisation première. (Cours p.155)"
        },
        {
          "value": "Avec la méthode de l'échelle, on peut diviser par n'importe quel nombre.",
          "true": false,
          "explanation": "Faux. On doit toujours diviser par le plus petit facteur PREMIER disponible. (Cours p.156)"
        },

        {
          "value": "Pour trouver le PPCM par la méthode de liste, on cherche le plus petit nombre qui apparaît dans les deux listes de multiples.",
          "true": true,
          "explanation": "Vrai. C'est exactement la définition du PPCM : le plus petit multiple commun aux deux nombres. (Cours p.157)"
        },
        {
          "value": "Avec la méthode des facteurs premiers, un facteur commun aux deux nombres doit être compté deux fois dans le PPCM.",
          "true": false,
          "explanation": "Faux. Un facteur premier commun est aligné en colonne et compté une seule fois dans le PPCM. (Cours p.158)"
        },

        {
          "value": "Le PPCM de deux nombres est toujours inférieur ou égal à leur produit.",
          "true": true,
          "explanation": "Vrai. Si les deux nombres partagent des facteurs communs, le PPCM sera strictement inférieur à leur produit. (Cours p.157)"
        },
        {
          "value": "Multiplier deux nombres ensemble est toujours la méthode la plus rapide pour trouver leur PPCM.",
          "true": false,
          "explanation": "Faux. Si les deux nombres partagent des facteurs communs, leur produit sera plus grand que le vrai PPCM. (Cours p.157)"
        }
      ]
    },
    "2": {
      "name": "Bonus 1 : Interactions Mathématiques",
      "questions": [
        { "value": "Affirmer que '112 est un multiple de 8' revient exactement au même que dire '8 est un facteur de 112'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
        { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },

        { "value": "Le nombre 97 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (97 × 1 = 97) est le nombre lui-même." },
        { "value": "Dès qu'un nombre est identifié comme un multiple de 97, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (97 × 1 = 97) qui reste un nombre premier." },

        { "value": "Les carrés parfaits, comme 121, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 11 pour 121) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
        { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },

        { "value": "Le Plus Petit Commun Multiple (PPCM) de 8 et 14 est 56, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (112).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
        { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 8 et 14), leur PPCM (56) sera plus petit que leur produit (112)." }
      ]
    },
    "3": {
      "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
      "questions": [
        { "value": "Dans la formule '500 + 55n' de Léo, le 500 représente un score de base fixe, et 55n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
        { "value": "L'équation '500 + 55n' signifie que Léo gagne 500 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 500 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (55n)." },

        { "value": "L'absence de nombre isolé dans la formule '115n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
        { "value": "La formule '115n' indique que Mia possédait 115 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '115 + ...'. Le 'n' indique une multiplication (115 fois le nombre de niveaux)." },

        { "value": "Même avec 500 points de retard au départ, la progression de 115 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (115) étant bien supérieure à celle de Léo (55), l'écart initial de 500 points sera inévitablement comblé." },
        { "value": "L'avance initiale de 500 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (115 contre 55), l'écart se réduit de 60 points à chaque niveau. Mia finira par gagner." },

        { "value": "Pour le niveau 7 de Léo, le calcul correct est 500 + (55 × 7), ce qui donne un score de 885.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 500 + 55n en remplaçant 'n' par 7." },
        { "value": "On obtient le score total de Léo au niveau 7 en multipliant simplement son score de départ (500) par 7.", "true": false, "explanation": "Faux. La base (500) est une constante, elle ne doit pas être multipliée. Seule la variable (55) est multipliée par les niveaux." },

        { "value": "Puisque sa formule est '115n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 115.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 115." },
        { "value": "Le fait de gagner 115 points par niveau empêchera les scores de Mia d'être de vrais multiples de 115.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
      ]
    }
  },
  answeredQuestions: {
    "1": { "name": "Niveau 1 : Les nuances des Multiples", "questions": [] },
    "2": { "name": "Niveau 2 : Pièges de la Divisibilité", "questions": [] },
    "3": { "name": "Niveau 3 : L'exploration des Facteurs", "questions": [] },
    "4": { "name": "Niveau 4 : Singularités des Premiers et Composés", "questions": [] },
    "5": { "name": "Bonus 1 : Interactions Mathématiques", "questions": [] },
    "6": { "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)", "questions": [] }
  }
}
,
{
  type: ELEMENT_TYPE.challenge,
  id: "challenge-multiples-facteurs-demi-tunnels-nouvelles-valeurs-v6",
  name: "Défi Multiples et Facteurs — Logique et Théorie",
  topScore: "0",
  questionBlocks: {
    "1": {
      "name": "Niveau 4 : Singularités des Premiers et Composés",
      "questions": [
        {
          "value": "Un nombre composé ne peut s'écrire que d'une seule façon comme produit de nombres premiers.",
          "true": true,
          "explanation": "Vrai. La factorisation première d'un nombre est toujours unique. (Cours p.152)"
        },
        {
          "value": "Dans un arbre de facteurs, peu importe la paire choisie au départ — la factorisation finale est toujours identique.",
          "true": true,
          "explanation": "Vrai. Le choix de la paire de départ n'influence pas le résultat final. (Cours p.153)"
        },

        {
          "value": "Pour construire un arbre de facteurs, il faut obligatoirement commencer par le plus petit facteur premier du nombre.",
          "true": false,
          "explanation": "Faux. On peut démarrer avec n'importe quelle paire de facteurs valide. Le résultat final reste identique. (Cours p.153)"
        },
        {
          "value": "Dans un arbre de facteurs, on encercle un nombre dès qu'il est premier car la branche est alors terminée.",
          "true": true,
          "explanation": "Vrai. Un facteur premier signifie que la branche est complète — on l'encercle et on ne le décompose plus. (Cours p.153)"
        },

        {
          "value": "La méthode de l'échelle produit la même factorisation première que la méthode de l'arbre de facteurs.",
          "true": true,
          "explanation": "Vrai. Les deux méthodes sont équivalentes et aboutissent toujours au même résultat. (Cours p.155)"
        },
        {
          "value": "Avec la méthode de l'échelle, on peut choisir librement par quel nombre on divise à chaque étape.",
          "true": false,
          "explanation": "Faux. On doit toujours diviser par le plus petit facteur PREMIER disponible, pas par n'importe quel nombre. (Cours p.156)"
        },

        {
          "value": "Pour trouver le PPCM par la méthode de liste, on identifie le plus petit nombre présent dans les deux listes de multiples.",
          "true": true,
          "explanation": "Vrai. C'est la définition du PPCM : le plus petit multiple commun aux deux nombres. (Cours p.157)"
        },
        {
          "value": "Dans la méthode des facteurs premiers, un facteur commun aux deux nombres est compté deux fois pour calculer le PPCM.",
          "true": false,
          "explanation": "Faux. Les facteurs communs sont alignés en colonne et comptés une seule fois dans le PPCM. (Cours p.158)"
        },

        {
          "value": "Si deux nombres n'ont aucun facteur premier en commun, alors leur PPCM est égal à leur produit.",
          "true": true,
          "explanation": "Vrai. Sans facteur commun à partager, aucune réduction n'est possible — le PPCM est alors exactement leur produit. (Cours p.157)"
        },
        {
          "value": "Le PPCM de deux nombres est toujours plus grand que chacun des deux nombres.",
          "true": true,
          "explanation": "Vrai. Par définition, un multiple d'un nombre est toujours supérieur ou égal à ce nombre — et le PPCM est au minimum égal au plus grand des deux. (Cours p.157)"
        }
      ]
    },
    "2": {
      "name": "Bonus 1 : Interactions Mathématiques",
      "questions": [
        { "value": "Affirmer que '112 est un multiple de 8' revient exactement au même que dire '8 est un facteur de 112'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
        { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },

        { "value": "Le nombre 97 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (97 × 1 = 97) est le nombre lui-même." },
        { "value": "Dès qu'un nombre est identifié comme un multiple de 97, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (97 × 1 = 97) qui reste un nombre premier." },

        { "value": "Les carrés parfaits, comme 121, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 11 pour 121) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
        { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },

        { "value": "Le Plus Petit Commun Multiple (PPCM) de 8 et 14 est 56, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (112).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
        { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 8 et 14), leur PPCM (56) sera plus petit que leur produit (112)." }
      ]
    },
    "3": {
      "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
      "questions": [
        { "value": "Dans la formule '500 + 55n' de Léo, le 500 représente un score de base fixe, et 55n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
        { "value": "L'équation '500 + 55n' signifie que Léo gagne 500 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 500 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (55n)." },

        { "value": "L'absence de nombre isolé dans la formule '115n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
        { "value": "La formule '115n' indique que Mia possédait 115 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '115 + ...'. Le 'n' indique une multiplication (115 fois le nombre de niveaux)." },

        { "value": "Même avec 500 points de retard au départ, la progression de 115 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (115) étant bien supérieure à celle de Léo (55), l'écart initial de 500 points sera inévitablement comblé." },
        { "value": "L'avance initiale de 500 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (115 contre 55), l'écart se réduit de 60 points à chaque niveau. Mia finira par gagner." },

        { "value": "Pour le niveau 7 de Léo, le calcul correct est 500 + (55 × 7), ce qui donne un score de 885.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 500 + 55n en remplaçant 'n' par 7." },
        { "value": "On obtient le score total de Léo au niveau 7 en multipliant simplement son score de départ (500) par 7.", "true": false, "explanation": "Faux. La base (500) est une constante, elle ne doit pas être multipliée. Seule la variable (55) est multipliée par les niveaux." },

        { "value": "Puisque sa formule est '115n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 115.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 115." },
        { "value": "Le fait de gagner 115 points par niveau empêchera les scores de Mia d'être de vrais multiples de 115.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
      ]
    }
  },
  answeredQuestions: {
    "1": { "name": "Niveau 1 : Les nuances des Multiples", "questions": [] },
    "2": { "name": "Niveau 2 : Pièges de la Divisibilité", "questions": [] },
    "3": { "name": "Niveau 3 : L'exploration des Facteurs", "questions": [] },
    "4": { "name": "Niveau 4 : Singularités des Premiers et Composés", "questions": [] },
    "5": { "name": "Bonus 1 : Interactions Mathématiques", "questions": [] },
    "6": { "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)", "questions": [] }
  }
}
,
{
  type: ELEMENT_TYPE.challenge,
  id: "challenge-multiples-facteurs-demi-tunnels-nouvelles-valeurs-v7",
  name: "Défi Multiples et Facteurs — Logique et Théorie",
  topScore: "0",
  questionBlocks: {
    "1": {
      "name": "Niveau 4 : Singularités des Premiers et Composés",
      "questions": [
        {
          "value": "La factorisation première d'un nombre ne change pas selon la méthode utilisée pour la trouver.",
          "true": true,
          "explanation": "Vrai. Qu'on utilise l'arbre ou l'échelle, la factorisation première est toujours unique. (Cours p.152)"
        },
        {
          "value": "Dans un arbre de facteurs, une branche se termine uniquement quand son bout est un nombre premier.",
          "true": true,
          "explanation": "Vrai. Tant qu'un facteur n'est pas premier, on continue à le décomposer. (Cours p.153)"
        },

        {
          "value": "Si on change la paire de départ dans un arbre de facteurs, on obtient une factorisation première différente.",
          "true": false,
          "explanation": "Faux. La paire de départ n'a aucune influence sur le résultat final — la factorisation est toujours la même. (Cours p.153)"
        },
        {
          "value": "Dans un arbre de facteurs, un nombre composé doit toujours être décomposé davantage.",
          "true": true,
          "explanation": "Vrai. Seuls les nombres premiers terminent une branche. Un nombre composé doit être divisé en facteurs plus petits. (Cours p.153)"
        },

        {
          "value": "La méthode de l'échelle consiste à diviser successivement par des nombres premiers jusqu'à obtenir un quotient premier.",
          "true": true,
          "explanation": "Vrai. On divise étape par étape par le plus petit premier disponible, jusqu'à ce que le quotient soit lui-même premier. (Cours p.155)"
        },
        {
          "value": "Avec la méthode de l'échelle, on s'arrête dès que le quotient est un nombre pair.",
          "true": false,
          "explanation": "Faux. On s'arrête uniquement quand le quotient est un nombre premier — pair ou impair. (Cours p.155-156)"
        },

        {
          "value": "Le PPCM de deux nombres est toujours un multiple de chacun des deux nombres.",
          "true": true,
          "explanation": "Vrai. Par définition, le PPCM est un multiple commun — il est donc divisible par chacun des deux nombres. (Cours p.157)"
        },
        {
          "value": "Dans la méthode des facteurs premiers pour le PPCM, on aligne les facteurs communs en colonnes pour ne les compter qu'une seule fois.",
          "true": true,
          "explanation": "Vrai. C'est précisément le but de l'alignement vertical : éviter de compter deux fois un facteur partagé. (Cours p.158)"
        },

        {
          "value": "Deux nombres premiers différents ont toujours un PPCM égal à leur produit.",
          "true": true,
          "explanation": "Vrai. Deux nombres premiers distincts n'ont aucun facteur commun — leur PPCM est donc leur produit. (Cours p.157)"
        },
        {
          "value": "Le PPCM de deux nombres peut être inférieur au plus grand des deux nombres.",
          "true": false,
          "explanation": "Faux. Le PPCM est un multiple commun, il est donc toujours supérieur ou égal au plus grand des deux nombres. (Cours p.157)"
        }
      ]
    },
    "2": {
      "name": "Bonus 1 : Interactions Mathématiques",
      "questions": [
        { "value": "Affirmer que '112 est un multiple de 8' revient exactement au même que dire '8 est un facteur de 112'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
        { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },

        { "value": "Le nombre 97 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (97 × 1 = 97) est le nombre lui-même." },
        { "value": "Dès qu'un nombre est identifié comme un multiple de 97, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (97 × 1 = 97) qui reste un nombre premier." },

        { "value": "Les carrés parfaits, comme 121, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 11 pour 121) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
        { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },

        { "value": "Le Plus Petit Commun Multiple (PPCM) de 8 et 14 est 56, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (112).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
        { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 8 et 14), leur PPCM (56) sera plus petit que leur produit (112)." }
      ]
    },
    "3": {
      "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
      "questions": [
        { "value": "Dans la formule '500 + 55n' de Léo, le 500 représente un score de base fixe, et 55n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
        { "value": "L'équation '500 + 55n' signifie que Léo gagne 500 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 500 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (55n)." },

        { "value": "L'absence de nombre isolé dans la formule '115n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
        { "value": "La formule '115n' indique que Mia possédait 115 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '115 + ...'. Le 'n' indique une multiplication (115 fois le nombre de niveaux)." },

        { "value": "Même avec 500 points de retard au départ, la progression de 115 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (115) étant bien supérieure à celle de Léo (55), l'écart initial de 500 points sera inévitablement comblé." },
        { "value": "L'avance initiale de 500 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (115 contre 55), l'écart se réduit de 60 points à chaque niveau. Mia finira par gagner." },

        { "value": "Pour le niveau 7 de Léo, le calcul correct est 500 + (55 × 7), ce qui donne un score de 885.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 500 + 55n en remplaçant 'n' par 7." },
        { "value": "On obtient le score total de Léo au niveau 7 en multipliant simplement son score de départ (500) par 7.", "true": false, "explanation": "Faux. La base (500) est une constante, elle ne doit pas être multipliée. Seule la variable (55) est multipliée par les niveaux." },

        { "value": "Puisque sa formule est '115n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 115.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 115." },
        { "value": "Le fait de gagner 115 points par niveau empêchera les scores de Mia d'être de vrais multiples de 115.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
      ]
    }
  },
  answeredQuestions: {
    "1": { "name": "Niveau 1 : Les nuances des Multiples", "questions": [] },
    "2": { "name": "Niveau 2 : Pièges de la Divisibilité", "questions": [] },
    "3": { "name": "Niveau 3 : L'exploration des Facteurs", "questions": [] },
    "4": { "name": "Niveau 4 : Singularités des Premiers et Composés", "questions": [] },
    "5": { "name": "Bonus 1 : Interactions Mathématiques", "questions": [] },
    "6": { "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)", "questions": [] }
  }
}
,

{
  type: ELEMENT_TYPE.challenge,
  id: "challenge-multiples-facteurs-demi-tunnels-nouvelles-valeurs-v8",
  name: "Défi Multiples et Facteurs — Logique et Théorie",
  topScore: "0",
  questionBlocks: {
    "1": {
      "name": "Niveau 4 : Singularités des Premiers et Composés",
      "questions": [
        {
          "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.",
          "true": true,
          "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)"
        },
        {
          "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.",
          "true": true,
          "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)"
        },

        {
          "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.",
          "true": false,
          "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)"
        },
        {
          "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.",
          "true": true,
          "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)"
        },

        {
          "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.",
          "true": true,
          "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)"
        },
        {
          "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.",
          "true": false,
          "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)"
        },

        {
          "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.",
          "true": true,
          "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)"
        },
        {
          "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.",
          "true": false,
          "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)"
        },

        {
          "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.",
          "true": true,
          "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)"
        },
        {
          "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.",
          "true": false,
          "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)"
        }
      ]
    },
    "2": {
      "name": "Bonus 1 : Interactions Mathématiques",
      "questions": [
        { "value": "Affirmer que '112 est un multiple de 8' revient exactement au même que dire '8 est un facteur de 112'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
        { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },

        { "value": "Le nombre 97 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (97 × 1 = 97) est le nombre lui-même." },
        { "value": "Dès qu'un nombre est identifié comme un multiple de 97, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (97 × 1 = 97) qui reste un nombre premier." },

        { "value": "Les carrés parfaits, comme 121, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 11 pour 121) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
        { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },

        { "value": "Le Plus Petit Commun Multiple (PPCM) de 8 et 14 est 56, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (112).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
        { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 8 et 14), leur PPCM (56) sera plus petit que leur produit (112)." }
      ]
    },
    "3": {
      "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
      "questions": [
        { "value": "Dans la formule '500 + 55n' de Léo, le 500 représente un score de base fixe, et 55n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
        { "value": "L'équation '500 + 55n' signifie que Léo gagne 500 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 500 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (55n)." },

        { "value": "L'absence de nombre isolé dans la formule '115n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
        { "value": "La formule '115n' indique que Mia possédait 115 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '115 + ...'. Le 'n' indique une multiplication (115 fois le nombre de niveaux)." },

        { "value": "Même avec 500 points de retard au départ, la progression de 115 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (115) étant bien supérieure à celle de Léo (55), l'écart initial de 500 points sera inévitablement comblé." },
        { "value": "L'avance initiale de 500 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (115 contre 55), l'écart se réduit de 60 points à chaque niveau. Mia finira par gagner." },

        { "value": "Pour le niveau 7 de Léo, le calcul correct est 500 + (55 × 7), ce qui donne un score de 885.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 500 + 55n en remplaçant 'n' par 7." },
        { "value": "On obtient le score total de Léo au niveau 7 en multipliant simplement son score de départ (500) par 7.", "true": false, "explanation": "Faux. La base (500) est une constante, elle ne doit pas être multipliée. Seule la variable (55) est multipliée par les niveaux." },

        { "value": "Puisque sa formule est '115n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 115.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 115." },
        { "value": "Le fait de gagner 115 points par niveau empêchera les scores de Mia d'être de vrais multiples de 115.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
      ]
    }
  },
  answeredQuestions: {
    "1": { "name": "Niveau 1 : Les nuances des Multiples", "questions": [] },
    "2": { "name": "Niveau 2 : Pièges de la Divisibilité", "questions": [] },
    "3": { "name": "Niveau 3 : L'exploration des Facteurs", "questions": [] },
    "4": { "name": "Niveau 4 : Singularités des Premiers et Composés", "questions": [] },
    "5": { "name": "Bonus 1 : Interactions Mathématiques", "questions": [] },
    "6": { "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)", "questions": [] }
  }
},



  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var1",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '104 est un multiple de 8' revient exactement au même que dire '8 est un facteur de 104'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 71 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (71 × 1 = 71) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 71, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (71 × 1 = 71) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 144, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 12 pour 144) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 6 et 15 est 30, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (90).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 6 et 15), leur PPCM (30) sera plus petit que leur produit (90)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '300 + 40n' de Léo, le 300 représente un score de base fixe, et 40n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '300 + 40n' signifie que Léo gagne 300 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 300 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (40n)." },
          { "value": "L'absence de nombre isolé dans la formule '85n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '85n' indique que Mia possédait 85 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '85 + ...'. Le 'n' indique une multiplication (85 fois le nombre de niveaux)." },
          { "value": "Même avec 300 points de retard au départ, la progression de 85 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (85) étant bien supérieure à celle de Léo (40), l'écart initial de 300 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 300 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (85 contre 40), l'écart se réduit de 45 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 5 de Léo, le calcul correct est 300 + (40 × 5), ce qui donne un score de 500.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 300 + 40n en remplaçant 'n' par 5." },
          { "value": "On obtient le score total de Léo au niveau 5 en multipliant simplement son score de départ (300) par 5.", "true": false, "explanation": "Faux. La base (300) est une constante, elle ne doit pas être multipliée. Seule la variable (40) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '85n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 85.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 85." },
          { "value": "Le fait de gagner 85 points par niveau empêchera les scores de Mia d'être de vrais multiples de 85.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var2",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '135 est un multiple de 9' revient exactement au même que dire '9 est un facteur de 135'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 83 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (83 × 1 = 83) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 83, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (83 × 1 = 83) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 225, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 15 pour 225) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 4 et 14 est 28, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (56).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 4 et 14), leur PPCM (28) sera plus petit que leur produit (56)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '450 + 30n' de Léo, le 450 représente un score de base fixe, et 30n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '450 + 30n' signifie que Léo gagne 450 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 450 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (30n)." },
          { "value": "L'absence de nombre isolé dans la formule '90n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '90n' indique que Mia possédait 90 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '90 + ...'. Le 'n' indique une multiplication (90 fois le nombre de niveaux)." },
          { "value": "Même avec 450 points de retard au départ, la progression de 90 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (90) étant bien supérieure à celle de Léo (30), l'écart initial de 450 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 450 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (90 contre 30), l'écart se réduit de 60 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 6 de Léo, le calcul correct est 450 + (30 × 6), ce qui donne un score de 630.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 450 + 30n en remplaçant 'n' par 6." },
          { "value": "On obtient le score total de Léo au niveau 6 en multipliant simplement son score de départ (450) par 6.", "true": false, "explanation": "Faux. La base (450) est une constante, elle ne doit pas être multipliée. Seule la variable (30) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '90n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 90.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 90." },
          { "value": "Le fait de gagner 90 points par niveau empêchera les scores de Mia d'être de vrais multiples de 90.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var3",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '126 est un multiple de 7' revient exactement au même que dire '7 est un facteur de 126'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 103 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (103 × 1 = 103) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 103, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (103 × 1 = 103) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 64, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 8 pour 64) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 10 et 15 est 30, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (150).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 10 et 15), leur PPCM (30) sera plus petit que leur produit (150)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '700 + 20n' de Léo, le 700 représente un score de base fixe, et 20n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '700 + 20n' signifie que Léo gagne 700 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 700 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (20n)." },
          { "value": "L'absence de nombre isolé dans la formule '120n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '120n' indique que Mia possédait 120 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '120 + ...'. Le 'n' indique une multiplication (120 fois le nombre de niveaux)." },
          { "value": "Même avec 700 points de retard au départ, la progression de 120 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (120) étant bien supérieure à celle de Léo (20), l'écart initial de 700 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 700 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (120 contre 20), l'écart se réduit de 100 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 4 de Léo, le calcul correct est 700 + (20 × 4), ce qui donne un score de 780.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 700 + 20n en remplaçant 'n' par 4." },
          { "value": "On obtient le score total de Léo au niveau 4 en multipliant simplement son score de départ (700) par 4.", "true": false, "explanation": "Faux. La base (700) est une constante, elle ne doit pas être multipliée. Seule la variable (20) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '120n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 120.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 120." },
          { "value": "Le fait de gagner 120 points par niveau empêchera les scores de Mia d'être de vrais multiples de 120.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var4",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '144 est un multiple de 6' revient exactement au même que dire '6 est un facteur de 144'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 107 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (107 × 1 = 107) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 107, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (107 × 1 = 107) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 256, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 16 pour 256) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 8 et 12 est 24, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (96).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 8 et 12), leur PPCM (24) sera plus petit que leur produit (96)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '250 + 60n' de Léo, le 250 représente un score de base fixe, et 60n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '250 + 60n' signifie que Léo gagne 250 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 250 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (60n)." },
          { "value": "L'absence de nombre isolé dans la formule '130n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '130n' indique que Mia possédait 130 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '130 + ...'. Le 'n' indique une multiplication (130 fois le nombre de niveaux)." },
          { "value": "Même avec 250 points de retard au départ, la progression de 130 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (130) étant bien supérieure à celle de Léo (60), l'écart initial de 250 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 250 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (130 contre 60), l'écart se réduit de 70 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 3 de Léo, le calcul correct est 250 + (60 × 3), ce qui donne un score de 430.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 250 + 60n en remplaçant 'n' par 3." },
          { "value": "On obtient le score total de Léo au niveau 3 en multipliant simplement son score de départ (250) par 3.", "true": false, "explanation": "Faux. La base (250) est une constante, elle ne doit pas être multipliée. Seule la variable (60) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '130n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 130.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 130." },
          { "value": "Le fait de gagner 130 points par niveau empêchera les scores de Mia d'être de vrais multiples de 130.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var5",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '108 est un multiple de 9' revient exactement au même que dire '9 est un facteur de 108'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 109 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (109 × 1 = 109) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 109, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (109 × 1 = 109) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 196, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 14 pour 196) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 12 et 16 est 48, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (192).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 12 et 16), leur PPCM (48) sera plus petit que leur produit (192)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '800 + 25n' de Léo, le 800 représente un score de base fixe, et 25n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '800 + 25n' signifie que Léo gagne 800 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 800 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (25n)." },
          { "value": "L'absence de nombre isolé dans la formule '150n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '150n' indique que Mia possédait 150 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '150 + ...'. Le 'n' indique une multiplication (150 fois le nombre de niveaux)." },
          { "value": "Même avec 800 points de retard au départ, la progression de 150 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (150) étant bien supérieure à celle de Léo (25), l'écart initial de 800 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 800 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (150 contre 25), l'écart se réduit de 125 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 8 de Léo, le calcul correct est 800 + (25 × 8), ce qui donne un score de 1000.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 800 + 25n en remplaçant 'n' par 8." },
          { "value": "On obtient le score total de Léo au niveau 8 en multipliant simplement son score de départ (800) par 8.", "true": false, "explanation": "Faux. La base (800) est une constante, elle ne doit pas être multipliée. Seule la variable (25) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '150n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 150.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 150." },
          { "value": "Le fait de gagner 150 points par niveau empêchera les scores de Mia d'être de vrais multiples de 150.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var6",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '168 est un multiple de 8' revient exactement au même que dire '8 est un facteur de 168'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 113 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (113 × 1 = 113) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 113, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (113 × 1 = 113) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 81, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 9 pour 81) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 9 et 15 est 45, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (135).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 9 et 15), leur PPCM (45) sera plus petit que leur produit (135)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '350 + 45n' de Léo, le 350 représente un score de base fixe, et 45n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '350 + 45n' signifie que Léo gagne 350 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 350 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (45n)." },
          { "value": "L'absence de nombre isolé dans la formule '105n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '105n' indique que Mia possédait 105 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '105 + ...'. Le 'n' indique une multiplication (105 fois le nombre de niveaux)." },
          { "value": "Même avec 350 points de retard au départ, la progression de 105 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (105) étant bien supérieure à celle de Léo (45), l'écart initial de 350 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 350 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (105 contre 45), l'écart se réduit de 60 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 5 de Léo, le calcul correct est 350 + (45 × 5), ce qui donne un score de 575.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 350 + 45n en remplaçant 'n' par 5." },
          { "value": "On obtient le score total de Léo au niveau 5 en multipliant simplement son score de départ (350) par 5.", "true": false, "explanation": "Faux. La base (350) est une constante, elle ne doit pas être multipliée. Seule la variable (45) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '105n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 105.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 105." },
          { "value": "Le fait de gagner 105 points par niveau empêchera les scores de Mia d'être de vrais multiples de 105.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var7",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '117 est un multiple de 9' revient exactement au même que dire '9 est un facteur de 117'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 127 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (127 × 1 = 127) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 127, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (127 × 1 = 127) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 400, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 20 pour 400) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 6 et 21 est 42, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (126).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 6 et 21), leur PPCM (42) sera plus petit que leur produit (126)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '550 + 35n' de Léo, le 550 représente un score de base fixe, et 35n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '550 + 35n' signifie que Léo gagne 550 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 550 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (35n)." },
          { "value": "L'absence de nombre isolé dans la formule '95n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '95n' indique que Mia possédait 95 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '95 + ...'. Le 'n' indique une multiplication (95 fois le nombre de niveaux)." },
          { "value": "Même avec 550 points de retard au départ, la progression de 95 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (95) étant bien supérieure à celle de Léo (35), l'écart initial de 550 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 550 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (95 contre 35), l'écart se réduit de 60 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 7 de Léo, le calcul correct est 550 + (35 × 7), ce qui donne un score de 795.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 550 + 35n en remplaçant 'n' par 7." },
          { "value": "On obtient le score total de Léo au niveau 7 en multipliant simplement son score de départ (550) par 7.", "true": false, "explanation": "Faux. La base (550) est une constante, elle ne doit pas être multipliée. Seule la variable (35) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '95n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 95.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 95." },
          { "value": "Le fait de gagner 95 points par niveau empêchera les scores de Mia d'être de vrais multiples de 95.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var8",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '132 est un multiple de 11' revient exactement au même que dire '11 est un facteur de 132'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 131 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (131 × 1 = 131) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 131, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (131 × 1 = 131) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 100, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 10 pour 100) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 14 et 21 est 42, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (294).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 14 et 21), leur PPCM (42) sera plus petit que leur produit (294)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '650 + 50n' de Léo, le 650 représente un score de base fixe, et 50n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '650 + 50n' signifie que Léo gagne 650 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 650 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (50n)." },
          { "value": "L'absence de nombre isolé dans la formule '125n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '125n' indique que Mia possédait 125 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '125 + ...'. Le 'n' indique une multiplication (125 fois le nombre de niveaux)." },
          { "value": "Même avec 650 points de retard au départ, la progression de 125 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (125) étant bien supérieure à celle de Léo (50), l'écart initial de 650 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 650 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (125 contre 50), l'écart se réduit de 75 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 6 de Léo, le calcul correct est 650 + (50 × 6), ce qui donne un score de 950.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 650 + 50n en remplaçant 'n' par 6." },
          { "value": "On obtient le score total de Léo au niveau 6 en multipliant simplement son score de départ (650) par 6.", "true": false, "explanation": "Faux. La base (650) est une constante, elle ne doit pas être multipliée. Seule la variable (50) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '125n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 125.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 125." },
          { "value": "Le fait de gagner 125 points par niveau empêchera les scores de Mia d'être de vrais multiples de 125.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var9",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '156 est un multiple de 12' revient exactement au même que dire '12 est un facteur de 156'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 137 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (137 × 1 = 137) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 137, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (137 × 1 = 137) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 324, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 18 pour 324) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 15 et 25 est 75, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (375).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 15 et 25), leur PPCM (75) sera plus petit que leur produit (375)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '400 + 70n' de Léo, le 400 représente un score de base fixe, et 70n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '400 + 70n' signifie que Léo gagne 400 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 400 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (70n)." },
          { "value": "L'absence de nombre isolé dans la formule '160n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '160n' indique que Mia possédait 160 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '160 + ...'. Le 'n' indique une multiplication (160 fois le nombre de niveaux)." },
          { "value": "Même avec 400 points de retard au départ, la progression de 160 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (160) étant bien supérieure à celle de Léo (70), l'écart initial de 400 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 400 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (160 contre 70), l'écart se réduit de 90 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 4 de Léo, le calcul correct est 400 + (70 × 4), ce qui donne un score de 680.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 400 + 70n en remplaçant 'n' par 4." },
          { "value": "On obtient le score total de Léo au niveau 4 en multipliant simplement son score de départ (400) par 4.", "true": false, "explanation": "Faux. La base (400) est une constante, elle ne doit pas être multipliée. Seule la variable (70) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '160n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 160.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 160." },
          { "value": "Le fait de gagner 160 points par niveau empêchera les scores de Mia d'être de vrais multiples de 160.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var10",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '152 est un multiple de 8' revient exactement au même que dire '8 est un facteur de 152'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 139 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (139 × 1 = 139) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 139, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (139 × 1 = 139) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 289, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 17 pour 289) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 10 et 25 est 50, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (250).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 10 et 25), leur PPCM (50) sera plus petit que leur produit (250)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '900 + 15n' de Léo, le 900 représente un score de base fixe, et 15n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '900 + 15n' signifie que Léo gagne 900 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 900 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (15n)." },
          { "value": "L'absence de nombre isolé dans la formule '110n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '110n' indique que Mia possédait 110 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '110 + ...'. Le 'n' indique une multiplication (110 fois le nombre de niveaux)." },
          { "value": "Même avec 900 points de retard au départ, la progression de 110 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (110) étant bien supérieure à celle de Léo (15), l'écart initial de 900 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 900 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (110 contre 15), l'écart se réduit de 95 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 9 de Léo, le calcul correct est 900 + (15 × 9), ce qui donne un score de 1035.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 900 + 15n en remplaçant 'n' par 9." },
          { "value": "On obtient le score total de Léo au niveau 9 en multipliant simplement son score de départ (900) par 9.", "true": false, "explanation": "Faux. La base (900) est une constante, elle ne doit pas être multipliée. Seule la variable (15) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '110n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 110.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 110." },
          { "value": "Le fait de gagner 110 points par niveau empêchera les scores de Mia d'être de vrais multiples de 110.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  }
,


  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var11",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '112 est un multiple de 7' revient exactement au même que dire '7 est un facteur de 112'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 149 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (149 × 1 = 149) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 149, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (149 × 1 = 149) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 441, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 21 pour 441) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 12 et 15 est 60, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (180).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 12 et 15), leur PPCM (60) sera plus petit que leur produit (180)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '950 + 20n' de Léo, le 950 représente un score de base fixe, et 20n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '950 + 20n' signifie que Léo gagne 950 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 950 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (20n)." },
          { "value": "L'absence de nombre isolé dans la formule '120n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '120n' indique que Mia possédait 120 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '120 + ...'. Le 'n' indique une multiplication (120 fois le nombre de niveaux)." },
          { "value": "Même avec 950 points de retard au départ, la progression de 120 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (120) étant bien supérieure à celle de Léo (20), l'écart initial de 950 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 950 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (120 contre 20), l'écart se réduit de 100 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 8 de Léo, le calcul correct est 950 + (20 × 8), ce qui donne un score de 1110.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 950 + 20n en remplaçant 'n' par 8." },
          { "value": "On obtient le score total de Léo au niveau 8 en multipliant simplement son score de départ (950) par 8.", "true": false, "explanation": "Faux. La base (950) est une constante, elle ne doit pas être multipliée. Seule la variable (20) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '120n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 120.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 120." },
          { "value": "Le fait de gagner 120 points par niveau empêchera les scores de Mia d'être de vrais multiples de 120.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var12",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '114 est un multiple de 6' revient exactement au même que dire '6 est un facteur de 114'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 151 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (151 × 1 = 151) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 151, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (151 × 1 = 151) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 484, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 22 pour 484) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 14 et 21 est 42, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (294).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 14 et 21), leur PPCM (42) sera plus petit que leur produit (294)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1000 + 30n' de Léo, le 1000 représente un score de base fixe, et 30n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1000 + 30n' signifie que Léo gagne 1000 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1000 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (30n)." },
          { "value": "L'absence de nombre isolé dans la formule '130n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '130n' indique que Mia possédait 130 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '130 + ...'. Le 'n' indique une multiplication (130 fois le nombre de niveaux)." },
          { "value": "Même avec 1000 points de retard au départ, la progression de 130 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (130) étant bien supérieure à celle de Léo (30), l'écart initial de 1000 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1000 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (130 contre 30), l'écart se réduit de 100 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 9 de Léo, le calcul correct est 1000 + (30 × 9), ce qui donne un score de 1270.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1000 + 30n en remplaçant 'n' par 9." },
          { "value": "On obtient le score total de Léo au niveau 9 en multipliant simplement son score de départ (1000) par 9.", "true": false, "explanation": "Faux. La base (1000) est une constante, elle ne doit pas être multipliée. Seule la variable (30) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '130n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 130.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 130." },
          { "value": "Le fait de gagner 130 points par niveau empêchera les scores de Mia d'être de vrais multiples de 130.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var13",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '128 est un multiple de 8' revient exactement au même que dire '8 est un facteur de 128'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 157 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (157 × 1 = 157) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 157, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (157 × 1 = 157) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 529, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 23 pour 529) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 10 et 12 est 60, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (120).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 10 et 12), leur PPCM (60) sera plus petit que leur produit (120)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1050 + 40n' de Léo, le 1050 représente un score de base fixe, et 40n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1050 + 40n' signifie que Léo gagne 1050 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1050 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (40n)." },
          { "value": "L'absence de nombre isolé dans la formule '140n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '140n' indique que Mia possédait 140 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '140 + ...'. Le 'n' indique une multiplication (140 fois le nombre de niveaux)." },
          { "value": "Même avec 1050 points de retard au départ, la progression de 140 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (140) étant bien supérieure à celle de Léo (40), l'écart initial de 1050 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1050 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (140 contre 40), l'écart se réduit de 100 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 5 de Léo, le calcul correct est 1050 + (40 × 5), ce qui donne un score de 1250.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1050 + 40n en remplaçant 'n' par 5." },
          { "value": "On obtient le score total de Léo au niveau 5 en multipliant simplement son score de départ (1050) par 5.", "true": false, "explanation": "Faux. La base (1050) est une constante, elle ne doit pas être multipliée. Seule la variable (40) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '140n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 140.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 140." },
          { "value": "Le fait de gagner 140 points par niveau empêchera les scores de Mia d'être de vrais multiples de 140.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var14",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '135 est un multiple de 5' revient exactement au même que dire '5 est un facteur de 135'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 163 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (163 × 1 = 163) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 163, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (163 × 1 = 163) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 576, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 24 pour 576) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 15 et 20 est 60, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (300).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 15 et 20), leur PPCM (60) sera plus petit que leur produit (300)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1100 + 50n' de Léo, le 1100 représente un score de base fixe, et 50n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1100 + 50n' signifie que Léo gagne 1100 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1100 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (50n)." },
          { "value": "L'absence de nombre isolé dans la formule '150n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '150n' indique que Mia possédait 150 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '150 + ...'. Le 'n' indique une multiplication (150 fois le nombre de niveaux)." },
          { "value": "Même avec 1100 points de retard au départ, la progression de 150 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (150) étant bien supérieure à celle de Léo (50), l'écart initial de 1100 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1100 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (150 contre 50), l'écart se réduit de 100 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 6 de Léo, le calcul correct est 1100 + (50 × 6), ce qui donne un score de 1400.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1100 + 50n en remplaçant 'n' par 6." },
          { "value": "On obtient le score total de Léo au niveau 6 en multipliant simplement son score de départ (1100) par 6.", "true": false, "explanation": "Faux. La base (1100) est une constante, elle ne doit pas être multipliée. Seule la variable (50) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '150n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 150.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 150." },
          { "value": "Le fait de gagner 150 points par niveau empêchera les scores de Mia d'être de vrais multiples de 150.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var15",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '144 est un multiple de 12' revient exactement au même que dire '12 est un facteur de 144'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 167 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (167 × 1 = 167) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 167, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (167 × 1 = 167) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 625, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 25 pour 625) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 16 et 24 est 48, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (384).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 16 et 24), leur PPCM (48) sera plus petit que leur produit (384)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1150 + 25n' de Léo, le 1150 représente un score de base fixe, et 25n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1150 + 25n' signifie que Léo gagne 1150 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1150 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (25n)." },
          { "value": "L'absence de nombre isolé dans la formule '125n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '125n' indique que Mia possédait 125 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '125 + ...'. Le 'n' indique une multiplication (125 fois le nombre de niveaux)." },
          { "value": "Même avec 1150 points de retard au départ, la progression de 125 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (125) étant bien supérieure à celle de Léo (25), l'écart initial de 1150 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1150 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (125 contre 25), l'écart se réduit de 100 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 4 de Léo, le calcul correct est 1150 + (25 × 4), ce qui donne un score de 1250.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1150 + 25n en remplaçant 'n' par 4." },
          { "value": "On obtient le score total de Léo au niveau 4 en multipliant simplement son score de départ (1150) par 4.", "true": false, "explanation": "Faux. La base (1150) est une constante, elle ne doit pas être multipliée. Seule la variable (25) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '125n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 125.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 125." },
          { "value": "Le fait de gagner 125 points par niveau empêchera les scores de Mia d'être de vrais multiples de 125.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var16",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '150 est un multiple de 10' revient exactement au même que dire '10 est un facteur de 150'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 173 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (173 × 1 = 173) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 173, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (173 × 1 = 173) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 676, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 26 pour 676) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 18 et 27 est 54, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (486).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 18 et 27), leur PPCM (54) sera plus petit que leur produit (486)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1200 + 35n' de Léo, le 1200 représente un score de base fixe, et 35n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1200 + 35n' signifie que Léo gagne 1200 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1200 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (35n)." },
          { "value": "L'absence de nombre isolé dans la formule '135n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '135n' indique que Mia possédait 135 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '135 + ...'. Le 'n' indique une multiplication (135 fois le nombre de niveaux)." },
          { "value": "Même avec 1200 points de retard au départ, la progression de 135 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (135) étant bien supérieure à celle de Léo (35), l'écart initial de 1200 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1200 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (135 contre 35), l'écart se réduit de 100 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 7 de Léo, le calcul correct est 1200 + (35 × 7), ce qui donne un score de 1445.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1200 + 35n en remplaçant 'n' par 7." },
          { "value": "On obtient le score total de Léo au niveau 7 en multipliant simplement son score de départ (1200) par 7.", "true": false, "explanation": "Faux. La base (1200) est une constante, elle ne doit pas être multipliée. Seule la variable (35) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '135n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 135.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 135." },
          { "value": "Le fait de gagner 135 points par niveau empêchera les scores de Mia d'être de vrais multiples de 135.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var17",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '162 est un multiple de 9' revient exactement au même que dire '9 est un facteur de 162'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 179 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (179 × 1 = 179) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 179, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (179 × 1 = 179) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 729, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 27 pour 729) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 20 et 30 est 60, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (600).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 20 et 30), leur PPCM (60) sera plus petit que leur produit (600)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1250 + 45n' de Léo, le 1250 représente un score de base fixe, et 45n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1250 + 45n' signifie que Léo gagne 1250 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1250 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (45n)." },
          { "value": "L'absence de nombre isolé dans la formule '145n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '145n' indique que Mia possédait 145 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '145 + ...'. Le 'n' indique une multiplication (145 fois le nombre de niveaux)." },
          { "value": "Même avec 1250 points de retard au départ, la progression de 145 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (145) étant bien supérieure à celle de Léo (45), l'écart initial de 1250 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1250 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (145 contre 45), l'écart se réduit de 100 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 8 de Léo, le calcul correct est 1250 + (45 × 8), ce qui donne un score de 1610.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1250 + 45n en remplaçant 'n' par 8." },
          { "value": "On obtient le score total de Léo au niveau 8 en multipliant simplement son score de départ (1250) par 8.", "true": false, "explanation": "Faux. La base (1250) est une constante, elle ne doit pas être multipliée. Seule la variable (45) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '145n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 145.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 145." },
          { "value": "Le fait de gagner 145 points par niveau empêchera les scores de Mia d'être de vrais multiples de 145.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var18",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '176 est un multiple de 11' revient exactement au même que dire '11 est un facteur de 176'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 181 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (181 × 1 = 181) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 181, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (181 × 1 = 181) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 784, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 28 pour 784) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 21 et 28 est 84, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (588).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 21 et 28), leur PPCM (84) sera plus petit que leur produit (588)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1300 + 55n' de Léo, le 1300 représente un score de base fixe, et 55n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1300 + 55n' signifie que Léo gagne 1300 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1300 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (55n)." },
          { "value": "L'absence de nombre isolé dans la formule '155n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '155n' indique que Mia possédait 155 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '155 + ...'. Le 'n' indique une multiplication (155 fois le nombre de niveaux)." },
          { "value": "Même avec 1300 points de retard au départ, la progression de 155 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (155) étant bien supérieure à celle de Léo (55), l'écart initial de 1300 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1300 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (155 contre 55), l'écart se réduit de 100 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 3 de Léo, le calcul correct est 1300 + (55 × 3), ce qui donne un score de 1465.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1300 + 55n en remplaçant 'n' par 3." },
          { "value": "On obtient le score total de Léo au niveau 3 en multipliant simplement son score de départ (1300) par 3.", "true": false, "explanation": "Faux. La base (1300) est une constante, elle ne doit pas être multipliée. Seule la variable (55) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '155n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 155.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 155." },
          { "value": "Le fait de gagner 155 points par niveau empêchera les scores de Mia d'être de vrais multiples de 155.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var19",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '182 est un multiple de 13' revient exactement au même que dire '13 est un facteur de 182'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 191 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (191 × 1 = 191) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 191, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (191 × 1 = 191) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 841, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 29 pour 841) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 24 et 36 est 72, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (864).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 24 et 36), leur PPCM (72) sera plus petit que leur produit (864)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1350 + 65n' de Léo, le 1350 représente un score de base fixe, et 65n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1350 + 65n' signifie que Léo gagne 1350 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1350 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (65n)." },
          { "value": "L'absence de nombre isolé dans la formule '165n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '165n' indique que Mia possédait 165 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '165 + ...'. Le 'n' indique une multiplication (165 fois le nombre de niveaux)." },
          { "value": "Même avec 1350 points de retard au départ, la progression de 165 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (165) étant bien supérieure à celle de Léo (65), l'écart initial de 1350 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1350 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (165 contre 65), l'écart se réduit de 100 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 5 de Léo, le calcul correct est 1350 + (65 × 5), ce qui donne un score de 1675.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1350 + 65n en remplaçant 'n' par 5." },
          { "value": "On obtient le score total de Léo au niveau 5 en multipliant simplement son score de départ (1350) par 5.", "true": false, "explanation": "Faux. La base (1350) est une constante, elle ne doit pas être multipliée. Seule la variable (65) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '165n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 165.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 165." },
          { "value": "Le fait de gagner 165 points par niveau empêchera les scores de Mia d'être de vrais multiples de 165.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var20",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '195 est un multiple de 15' revient exactement au même que dire '15 est un facteur de 195'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 193 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (193 × 1 = 193) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 193, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (193 × 1 = 193) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 900, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 30 pour 900) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 25 et 35 est 175, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (875).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 25 et 35), leur PPCM (175) sera plus petit que leur produit (875)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1400 + 75n' de Léo, le 1400 représente un score de base fixe, et 75n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1400 + 75n' signifie que Léo gagne 1400 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1400 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (75n)." },
          { "value": "L'absence de nombre isolé dans la formule '175n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '175n' indique que Mia possédait 175 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '175 + ...'. Le 'n' indique une multiplication (175 fois le nombre de niveaux)." },
          { "value": "Même avec 1400 points de retard au départ, la progression de 175 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (175) étant bien supérieure à celle de Léo (75), l'écart initial de 1400 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1400 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (175 contre 75), l'écart se réduit de 100 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 6 de Léo, le calcul correct est 1400 + (75 × 6), ce qui donne un score de 1850.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1400 + 75n en remplaçant 'n' par 6." },
          { "value": "On obtient le score total de Léo au niveau 6 en multipliant simplement son score de départ (1400) par 6.", "true": false, "explanation": "Faux. La base (1400) est une constante, elle ne doit pas être multipliée. Seule la variable (75) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '175n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 175.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 175." },
          { "value": "Le fait de gagner 175 points par niveau empêchera les scores de Mia d'être de vrais multiples de 175.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var21",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '204 est un multiple de 12' revient exactement au même que dire '12 est un facteur de 204'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 197 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (197 × 1 = 197) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 197, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (197 × 1 = 197) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 961, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 31 pour 961) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 15 et 35 est 105, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (525).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 15 et 35), leur PPCM (105) sera plus petit que leur produit (525)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1450 + 15n' de Léo, le 1450 représente un score de base fixe, et 15n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1450 + 15n' signifie que Léo gagne 1450 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1450 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (15n)." },
          { "value": "L'absence de nombre isolé dans la formule '115n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '115n' indique que Mia possédait 115 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '115 + ...'. Le 'n' indique une multiplication (115 fois le nombre de niveaux)." },
          { "value": "Même avec 1450 points de retard au départ, la progression de 115 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (115) étant bien supérieure à celle de Léo (15), l'écart initial de 1450 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1450 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (115 contre 15), l'écart se réduit de 100 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 9 de Léo, le calcul correct est 1450 + (15 × 9), ce qui donne un score de 1585.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1450 + 15n en remplaçant 'n' par 9." },
          { "value": "On obtient le score total de Léo au niveau 9 en multipliant simplement son score de départ (1450) par 9.", "true": false, "explanation": "Faux. La base (1450) est une constante, elle ne doit pas être multipliée. Seule la variable (15) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '115n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 115.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 115." },
          { "value": "Le fait de gagner 115 points par niveau empêchera les scores de Mia d'être de vrais multiples de 115.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var22",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '210 est un multiple de 14' revient exactement au même que dire '14 est un facteur de 210'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 199 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (199 × 1 = 199) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 199, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (199 × 1 = 199) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 1024, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 32 pour 1024) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 18 et 24 est 72, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (432).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 18 et 24), leur PPCM (72) sera plus petit que leur produit (432)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1500 + 25n' de Léo, le 1500 représente un score de base fixe, et 25n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1500 + 25n' signifie que Léo gagne 1500 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1500 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (25n)." },
          { "value": "L'absence de nombre isolé dans la formule '125n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '125n' indique que Mia possédait 125 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '125 + ...'. Le 'n' indique une multiplication (125 fois le nombre de niveaux)." },
          { "value": "Même avec 1500 points de retard au départ, la progression de 125 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (125) étant bien supérieure à celle de Léo (25), l'écart initial de 1500 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1500 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (125 contre 25), l'écart se réduit de 100 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 4 de Léo, le calcul correct est 1500 + (25 × 4), ce qui donne un score de 1600.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1500 + 25n en remplaçant 'n' par 4." },
          { "value": "On obtient le score total de Léo au niveau 4 en multipliant simplement son score de départ (1500) par 4.", "true": false, "explanation": "Faux. La base (1500) est une constante, elle ne doit pas être multipliée. Seule la variable (25) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '125n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 125.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 125." },
          { "value": "Le fait de gagner 125 points par niveau empêchera les scores de Mia d'être de vrais multiples de 125.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var23",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '216 est un multiple de 18' revient exactement au même que dire '18 est un facteur de 216'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 211 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (211 × 1 = 211) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 211, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (211 × 1 = 211) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 1089, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 33 pour 1089) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 22 et 33 est 66, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (726).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 22 et 33), leur PPCM (66) sera plus petit que leur produit (726)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1550 + 30n' de Léo, le 1550 représente un score de base fixe, et 30n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1550 + 30n' signifie que Léo gagne 1550 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1550 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (30n)." },
          { "value": "L'absence de nombre isolé dans la formule '150n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '150n' indique que Mia possédait 150 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '150 + ...'. Le 'n' indique une multiplication (150 fois le nombre de niveaux)." },
          { "value": "Même avec 1550 points de retard au départ, la progression de 150 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (150) étant bien supérieure à celle de Léo (30), l'écart initial de 1550 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1550 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (150 contre 30), l'écart se réduit de 120 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 5 de Léo, le calcul correct est 1550 + (30 × 5), ce qui donne un score de 1700.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1550 + 30n en remplaçant 'n' par 5." },
          { "value": "On obtient le score total de Léo au niveau 5 en multipliant simplement son score de départ (1550) par 5.", "true": false, "explanation": "Faux. La base (1550) est une constante, elle ne doit pas être multipliée. Seule la variable (30) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '150n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 150.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 150." },
          { "value": "Le fait de gagner 150 points par niveau empêchera les scores de Mia d'être de vrais multiples de 150.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var24",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '225 est un multiple de 15' revient exactement au même que dire '15 est un facteur de 225'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 223 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (223 × 1 = 223) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 223, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (223 × 1 = 223) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 1156, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 34 pour 1156) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 16 et 20 est 80, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (320).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 16 et 20), leur PPCM (80) sera plus petit que leur produit (320)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1600 + 40n' de Léo, le 1600 représente un score de base fixe, et 40n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1600 + 40n' signifie que Léo gagne 1600 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1600 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (40n)." },
          { "value": "L'absence de nombre isolé dans la formule '160n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '160n' indique que Mia possédait 160 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '160 + ...'. Le 'n' indique une multiplication (160 fois le nombre de niveaux)." },
          { "value": "Même avec 1600 points de retard au départ, la progression de 160 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (160) étant bien supérieure à celle de Léo (40), l'écart initial de 1600 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1600 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (160 contre 40), l'écart se réduit de 120 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 7 de Léo, le calcul correct est 1600 + (40 × 7), ce qui donne un score de 1880.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1600 + 40n en remplaçant 'n' par 7." },
          { "value": "On obtient le score total de Léo au niveau 7 en multipliant simplement son score de départ (1600) par 7.", "true": false, "explanation": "Faux. La base (1600) est une constante, elle ne doit pas être multipliée. Seule la variable (40) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '160n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 160.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 160." },
          { "value": "Le fait de gagner 160 points par niveau empêchera les scores de Mia d'être de vrais multiples de 160.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var25",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '234 est un multiple de 13' revient exactement au même que dire '13 est un facteur de 234'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 227 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (227 × 1 = 227) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 227, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (227 × 1 = 227) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 1225, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 35 pour 1225) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 20 et 25 est 100, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (500).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 20 et 25), leur PPCM (100) sera plus petit que leur produit (500)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1650 + 50n' de Léo, le 1650 représente un score de base fixe, et 50n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1650 + 50n' signifie que Léo gagne 1650 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1650 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (50n)." },
          { "value": "L'absence de nombre isolé dans la formule '170n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '170n' indique que Mia possédait 170 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '170 + ...'. Le 'n' indique une multiplication (170 fois le nombre de niveaux)." },
          { "value": "Même avec 1650 points de retard au départ, la progression de 170 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (170) étant bien supérieure à celle de Léo (50), l'écart initial de 1650 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1650 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (170 contre 50), l'écart se réduit de 120 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 8 de Léo, le calcul correct est 1650 + (50 × 8), ce qui donne un score de 2050.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1650 + 50n en remplaçant 'n' par 8." },
          { "value": "On obtient le score total de Léo au niveau 8 en multipliant simplement son score de départ (1650) par 8.", "true": false, "explanation": "Faux. La base (1650) est une constante, elle ne doit pas être multipliée. Seule la variable (50) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '170n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 170.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 170." },
          { "value": "Le fait de gagner 170 points par niveau empêchera les scores de Mia d'être de vrais multiples de 170.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var26",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '240 est un multiple de 16' revient exactement au même que dire '16 est un facteur de 240'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 229 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (229 × 1 = 229) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 229, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (229 × 1 = 229) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 1296, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 36 pour 1296) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 12 et 16 est 48, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (192).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 12 et 16), leur PPCM (48) sera plus petit que leur produit (192)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1700 + 60n' de Léo, le 1700 représente un score de base fixe, et 60n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1700 + 60n' signifie que Léo gagne 1700 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1700 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (60n)." },
          { "value": "L'absence de nombre isolé dans la formule '180n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '180n' indique que Mia possédait 180 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '180 + ...'. Le 'n' indique une multiplication (180 fois le nombre de niveaux)." },
          { "value": "Même avec 1700 points de retard au départ, la progression de 180 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (180) étant bien supérieure à celle de Léo (60), l'écart initial de 1700 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1700 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (180 contre 60), l'écart se réduit de 120 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 3 de Léo, le calcul correct est 1700 + (60 × 3), ce qui donne un score de 1880.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1700 + 60n en remplaçant 'n' par 3." },
          { "value": "On obtient le score total de Léo au niveau 3 en multipliant simplement son score de départ (1700) par 3.", "true": false, "explanation": "Faux. La base (1700) est une constante, elle ne doit pas être multipliée. Seule la variable (60) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '180n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 180.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 180." },
          { "value": "Le fait de gagner 180 points par niveau empêchera les scores de Mia d'être de vrais multiples de 180.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var27",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '252 est un multiple de 14' revient exactement au même que dire '14 est un facteur de 252'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 233 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (233 × 1 = 233) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 233, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (233 × 1 = 233) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 1369, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 37 pour 1369) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 14 et 35 est 70, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (490).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 14 et 35), leur PPCM (70) sera plus petit que leur produit (490)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1750 + 70n' de Léo, le 1750 représente un score de base fixe, et 70n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1750 + 70n' signifie que Léo gagne 1750 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1750 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (70n)." },
          { "value": "L'absence de nombre isolé dans la formule '190n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '190n' indique que Mia possédait 190 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '190 + ...'. Le 'n' indique une multiplication (190 fois le nombre de niveaux)." },
          { "value": "Même avec 1750 points de retard au départ, la progression de 190 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (190) étant bien supérieure à celle de Léo (70), l'écart initial de 1750 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1750 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (190 contre 70), l'écart se réduit de 120 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 6 de Léo, le calcul correct est 1750 + (70 × 6), ce qui donne un score de 2170.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1750 + 70n en remplaçant 'n' par 6." },
          { "value": "On obtient le score total de Léo au niveau 6 en multipliant simplement son score de départ (1750) par 6.", "true": false, "explanation": "Faux. La base (1750) est une constante, elle ne doit pas être multipliée. Seule la variable (70) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '190n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 190.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 190." },
          { "value": "Le fait de gagner 190 points par niveau empêchera les scores de Mia d'être de vrais multiples de 190.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var28",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '264 est un multiple de 22' revient exactement au même que dire '22 est un facteur de 264'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 239 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (239 × 1 = 239) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 239, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (239 × 1 = 239) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 1444, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 38 pour 1444) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 24 et 30 est 120, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (720).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 24 et 30), leur PPCM (120) sera plus petit que leur produit (720)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1800 + 80n' de Léo, le 1800 représente un score de base fixe, et 80n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1800 + 80n' signifie que Léo gagne 1800 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1800 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (80n)." },
          { "value": "L'absence de nombre isolé dans la formule '200n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '200n' indique que Mia possédait 200 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '200 + ...'. Le 'n' indique une multiplication (200 fois le nombre de niveaux)." },
          { "value": "Même avec 1800 points de retard au départ, la progression de 200 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (200) étant bien supérieure à celle de Léo (80), l'écart initial de 1800 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1800 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (200 contre 80), l'écart se réduit de 120 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 4 de Léo, le calcul correct est 1800 + (80 × 4), ce qui donne un score de 2120.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1800 + 80n en remplaçant 'n' par 4." },
          { "value": "On obtient le score total de Léo au niveau 4 en multipliant simplement son score de départ (1800) par 4.", "true": false, "explanation": "Faux. La base (1800) est une constante, elle ne doit pas être multipliée. Seule la variable (80) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '200n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 200.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 200." },
          { "value": "Le fait de gagner 200 points par niveau empêchera les scores de Mia d'être de vrais multiples de 200.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var29",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '275 est un multiple de 11' revient exactement au même que dire '11 est un facteur de 275'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 241 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (241 × 1 = 241) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 241, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (241 × 1 = 241) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 1521, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 39 pour 1521) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 26 et 39 est 78, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (1014).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 26 et 39), leur PPCM (78) sera plus petit que leur produit (1014)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1850 + 90n' de Léo, le 1850 représente un score de base fixe, et 90n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1850 + 90n' signifie que Léo gagne 1850 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1850 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (90n)." },
          { "value": "L'absence de nombre isolé dans la formule '210n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '210n' indique que Mia possédait 210 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '210 + ...'. Le 'n' indique une multiplication (210 fois le nombre de niveaux)." },
          { "value": "Même avec 1850 points de retard au départ, la progression de 210 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (210) étant bien supérieure à celle de Léo (90), l'écart initial de 1850 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1850 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (210 contre 90), l'écart se réduit de 120 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 5 de Léo, le calcul correct est 1850 + (90 × 5), ce qui donne un score de 2300.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1850 + 90n en remplaçant 'n' par 5." },
          { "value": "On obtient le score total de Léo au niveau 5 en multipliant simplement son score de départ (1850) par 5.", "true": false, "explanation": "Faux. La base (1850) est une constante, elle ne doit pas être multipliée. Seule la variable (90) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '210n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 210.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 210." },
          { "value": "Le fait de gagner 210 points par niveau empêchera les scores de Mia d'être de vrais multiples de 210.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },
  {
    "type": ELEMENT_TYPE.challenge,
    "id": "challenge-multiples-facteurs-v8-var30",
    "name": "Défi Multiples et Facteurs — Logique et Théorie",
    "topScore": "0",
    "questionBlocks": {
      "1": {
        "name": "Niveau 4 : Singularités des Premiers et Composés",
        "questions": [
          { "value": "Un nombre premier ne peut jamais être le résultat d'une multiplication de deux nombres supérieurs à 1.", "true": true, "explanation": "Vrai. Si un nombre peut s'écrire comme produit de deux facteurs supérieurs à 1, il est composé — pas premier. (Cours p.152)" },
          { "value": "La factorisation première d'un nombre composé contient toujours au moins deux facteurs premiers.", "true": true, "explanation": "Vrai. Par définition, un nombre composé a plus de deux diviseurs — sa factorisation première contient donc au moins deux facteurs. (Cours p.152)" },
          { "value": "Dans un arbre de facteurs, on peut encercler un nombre composé pour terminer une branche.", "true": false, "explanation": "Faux. On encercle uniquement les nombres premiers. Un nombre composé doit obligatoirement être décomposé davantage. (Cours p.153)" },
          { "value": "La factorisation première est le produit de tous les nombres encerclés dans l'arbre de facteurs.", "true": true, "explanation": "Vrai. Les nombres encerclés sont tous les facteurs premiers — leur produit donne la factorisation première. (Cours p.153)" },
          { "value": "Dans la méthode de l'échelle, les nombres sur les côtés et en haut forment ensemble la factorisation première.", "true": true, "explanation": "Vrai. Le cours précise : 'the prime factorization is the product of all the primes on the sides and top of the ladder'. (Cours p.155)" },
          { "value": "Dans la méthode de l'échelle, on continue de diviser même quand le quotient est déjà un nombre premier.", "true": false, "explanation": "Faux. On s'arrête précisément quand le quotient est premier. C'est le signal que la décomposition est terminée. (Cours p.155)" },
          { "value": "Le PPCM de deux nombres est forcément un multiple commun à ces deux nombres.", "true": true, "explanation": "Vrai. C'est sa définition même : le Plus Petit Multiple Commun est un multiple partagé par les deux nombres. (Cours p.157)" },
          { "value": "Dans la méthode des facteurs premiers, un facteur qui n'apparaît que dans un seul des deux nombres est ignoré dans le calcul du PPCM.", "true": false, "explanation": "Faux. Tous les facteurs — communs ou non — sont inclus dans le PPCM. Seuls les facteurs communs sont comptés une fois au lieu de deux. (Cours p.158)" },
          { "value": "Si un nombre est un multiple de l'autre, alors le PPCM des deux est simplement le plus grand des deux.", "true": true, "explanation": "Vrai. Si l'un est déjà un multiple de l'autre, le plus grand est automatiquement leur plus petit multiple commun. (Cours p.157)" },
          { "value": "La méthode de liste et la méthode des facteurs premiers peuvent donner des PPCM différents pour les mêmes nombres.", "true": false, "explanation": "Faux. Le PPCM est unique — quelle que soit la méthode utilisée, le résultat est toujours identique. (Cours p.157-158)" }
        ]
      },
      "2": {
        "name": "Bonus 1 : Interactions Mathématiques",
        "questions": [
          { "value": "Affirmer que '288 est un multiple de 12' revient exactement au même que dire '12 est un facteur de 288'.", "true": true, "explanation": "Vrai. Les mots 'multiple' et 'diviseur' (ou facteur) décrivent la même relation dans un sens de lecture opposé." },
          { "value": "Les termes 'multiple' et 'facteur' n'ont strictement aucun lien mathématique de réciprocité entre eux.", "true": false, "explanation": "Faux. Ils sont les deux faces de la même pièce liant une multiplication et une division exacte." },
          { "value": "Le nombre 251 est la preuve qu'on peut être dans sa propre table de multiples tout en restant un nombre premier.", "true": true, "explanation": "Vrai. Le premier multiple de tout nombre premier (251 × 1 = 251) est le nombre lui-même." },
          { "value": "Dès qu'un nombre est identifié comme un multiple de 251, il est obligatoirement un nombre composé.", "true": false, "explanation": "Faux. Il y a l'exception du premier multiple positif (251 × 1 = 251) qui reste un nombre premier." },
          { "value": "Les carrés parfaits, comme 1600, sont les seuls nombres à posséder une quantité impaire de facteurs.", "true": true, "explanation": "Vrai. La racine carrée d'un carré parfait (ex: 40 pour 1600) ne compte qu'une fois dans la liste, ce qui rend le total impair." },
          { "value": "Les carrés parfaits respectent la règle classique et ont tous un nombre de diviseurs qui est pair.", "true": false, "explanation": "Faux. Les carrés parfaits sont l'unique exception à cette règle mathématique des paires." },
          { "value": "Le Plus Petit Commun Multiple (PPCM) de 30 et 45 est 90, ce qui prouve qu'il n'est pas toujours égal à leur multiplication directe (1350).", "true": true, "explanation": "Vrai. Cet exemple démontre parfaitement que multiplier les deux nombres n'est pas la règle universelle." },
          { "value": "Pour trouver le PPCM de n'importe quelle paire de nombres, la seule méthode est de les multiplier entre eux.", "true": false, "explanation": "Faux. S'ils partagent des facteurs (comme 30 et 45), leur PPCM (90) sera plus petit que leur produit (1350)." }
        ]
      },
      "3": {
        "name": "Bonus 2 : Algèbre (Les scores de Léo et Mia)",
        "questions": [
          { "value": "Dans la formule '1900 + 15n' de Léo, le 1900 représente un score de base fixe, et 15n les points variables par niveau.", "true": true, "explanation": "Vrai. C'est l'explication exacte de cette écriture algébrique : un capital auquel on ajoute une progression." },
          { "value": "L'équation '1900 + 15n' signifie que Léo gagne 1900 points à chaque fois qu'il termine un nouveau niveau.", "true": false, "explanation": "Faux. Le 1900 est une constante, c'est son score de départ. Les points gagnés par niveau sont la variable (15n)." },
          { "value": "L'absence de nombre isolé dans la formule '135n' de Mia confirme algébriquement qu'elle a démarré la partie à zéro point.", "true": true, "explanation": "Vrai. C'est la traduction algébrique parfaite d'un départ à zéro." },
          { "value": "La formule '135n' indique que Mia possédait 135 points d'avance au tout début du jeu.", "true": false, "explanation": "Faux. S'il y avait un score de base, l'équation s'écrirait '135 + ...'. Le 'n' indique une multiplication (135 fois le nombre de niveaux)." },
          { "value": "Même avec 1900 points de retard au départ, la progression de 135 points par niveau de Mia lui permettra de dépasser Léo.", "true": true, "explanation": "Vrai. La vitesse de progression de Mia (135) étant bien supérieure à celle de Léo (15), l'écart initial de 1900 points sera inévitablement comblé." },
          { "value": "L'avance initiale de 1900 points de Léo est mathématiquement impossible à rattraper pour Mia.", "true": false, "explanation": "Faux. Avec un gain supérieur (135 contre 15), l'écart se réduit de 120 points à chaque niveau. Mia finira par gagner." },
          { "value": "Pour le niveau 9 de Léo, le calcul correct est 1900 + (15 × 9), ce qui donne un score de 2035.", "true": true, "explanation": "Vrai. On applique strictement la formule algébrique : 1900 + 15n en remplaçant 'n' par 9." },
          { "value": "On obtient le score total de Léo au niveau 9 en multipliant simplement son score de départ (1900) par 9.", "true": false, "explanation": "Faux. La base (1900) est une constante, elle ne doit pas être multipliée. Seule la variable (15) est multipliée par les niveaux." },
          { "value": "Puisque sa formule est '135n' sans constante ajoutée, tous les scores de Mia seront de parfaits multiples de 135.", "true": true, "explanation": "Vrai. En faisant x1, x2, x3... elle récite en fait algébriquement la table des multiples de 135." },
          { "value": "Le fait de gagner 135 points par niveau empêchera les scores de Mia d'être de vrais multiples de 135.", "true": false, "explanation": "Faux. C'est exactement l'inverse : parce qu'elle n'a pas de points de base pour fausser le calcul, ses scores sont des multiples purs." }
        ]
      },
      "answeredQuestions": { "1": { "name": "Niveau 4", "questions": [] }, "2": { "name": "Bonus 1", "questions": [] }, "3": { "name": "Bonus 2", "questions": [] } }
    }
  },

  //challenge end

    {
  type: ELEMENT_TYPE.form,
  id: GOLEM_IDS.golem2.toString(),
  questionIndex: 0,
  formBlocks: [
    // Soustractions simples
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "9 − 4 = ?",
      answer: "5",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "9 − 3 = ?",
      answer: "6",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "8 − 0 = ?",
      answer: "8",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "2 − 0 = ?",
      answer: "2",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "45 − 21 = ?",
      answer: "24",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "38 − 16 = ?",
      answer: "22",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "85 − 52 = ?",
      answer: "33",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "99 − 47 = ?",
      answer: "52",
      validated: false
    },
    // Soustractions à 3 chiffres
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "268 − 106 = ?",
      answer: "162",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "493 − 370 = ?",
      answer: "123",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "75 − 47 = ?",
      answer: "28",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "63 − 59 = ?",
      answer: "4",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "461 − 239 = ?",
      answer: "222",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "486 − 257 = ?",
      answer: "229",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "525 − 179 = ?",
      answer: "346",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "542 − 288 = ?",
      answer: "254",
      validated: false
    },
    // Grands nombres
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "6318 − 2799 = ?",
      answer: "3519",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "8153 − 3978 = ?",
      answer: "4175",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "2150 − 964 = ?",
      answer: "1186",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "4245 − 899 = ?",
      answer: "3346",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "5946 − 4625 = ?",
      answer: "1321",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "7775 − 3251 = ?",
      answer: "4524",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "43650 − 8982 = ?",
      answer: "34668",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "35162 − 7885 = ?",
      answer: "27277",
      validated: false
    },
    // Pratique mixte
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "76 − 47 = ?",
      answer: "29",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "91 − 53 = ?",
      answer: "38",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "256 − 184 = ?",
      answer: "72",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "305 − 262 = ?",
      answer: "43",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "2015 − 1993 = ?",
      answer: "22",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "2020 − 1984 = ?",
      answer: "36",
      validated: false
    },
    // Phrases → calcul
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "La différence de 10 et 3 = ?",
      answer: "7",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "La différence de 12 et 8 = ?",
      answer: "4",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Soustraire 28 de 75 = ?",
      answer: "47",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Soustraire 59 de 81 = ?",
      answer: "22",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "13 de moins que 41 = ?",
      answer: "28",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "15 de moins que 19 = ?",
      answer: "4",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "La différence de 100 et 76 = ?",
      answer: "24",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "La différence de 1000 et 945 = ?",
      answer: "55",
      validated: false
    },
    // Problèmes concrets
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Las Vegas : 80° le jour, 63° la nuit. Quelle est la différence ? = ?",
      answer: "17",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Phoenix : 97° le jour, 73° la nuit. Quelle est la différence ? = ?",
      answer: "24",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Vélo à 399$, prix normal 650$. Quelle est la remise ? = ?",
      answer: "251",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Matelas à 755$, prix normal 1600$. Quelle est la remise ? = ?",
      answer: "845",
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
  id: "challenge-soustraction-entiers-01",
  name: "Défi Soustraction de nombres entiers",
  topScore: "0",
  questionBlocks: {
    1: {
      name: "Prérequis > Nombres entiers > Challenge 3 > Niveau 1 /4 : Vocabulaire de la soustraction",
      questions: [
        { value: "Le résultat d'une soustraction s'appelle une différence.", true: true, explanation: "Dans a − b = c, c est appelé la différence. C'est le terme standard pour désigner le résultat d'une soustraction." },
        { value: "Dans 18 − 16, le nombre 18 s'appelle le soustracteur.", true: false, explanation: "18 est le minuende (le nombre dont on soustrait). 16 est le soustracteur (ou subtrahend). La différence est le résultat." },
        { value: "Le signe − se lit « moins ».", true: true, explanation: "Le symbole − est le signe de la soustraction et se lit « moins » : 15 − 9 se lit « quinze moins neuf »." },
        { value: "« La différence de 10 et 3 » est une façon de dire 10 − 3.", true: true, explanation: "« La différence de a et b » est la traduction directe de a − b." }
      ]
    },
    2: {
      name: "Prérequis > Nombres entiers > Challenge 3 > Niveau 2 /4 : Lien entre addition et soustraction",
      questions: [
        { value: "Soustraire une valeur est équivalent à additionner son opposé.", true: true, explanation: "a − b = a + (−b). C'est pourquoi on peut toujours vérifier une soustraction en faisant l'addition inverse." },
        { value: "On peut vérifier une soustraction en faisant une addition.", true: true, explanation: "Si a − b = c, alors c + b = a. L'addition et la soustraction sont des opérations inverses l'une de l'autre." },
        { value: "La soustraction est l'opération inverse de l'addition.", true: true, explanation: "Addition et soustraction se « défont » mutuellement : (a + b) − b = a et (a − b) + b = a." },
        { value: "La soustraction est commutative : a − b = b − a.", true: false, explanation: "La soustraction n'est pas commutative : 9 − 4 = 5, mais 4 − 9 ≠ 5. L'ordre des termes change le résultat." }
      ]
    },
    3: {
      name: "Prérequis > Nombres entiers > Challenge 3 > Niveau 3 /4 : Propriétés de la soustraction",
      questions: [
        { value: "a − 0 = a pour tout entier naturel a.", true: true, explanation: "Soustraire 0 ne change pas la valeur d'un nombre. C'est analogue à l'identité additive." },
        { value: "0 − a = a pour tout entier naturel a.", true: false, explanation: "0 − a = −a, pas a. Pour les entiers naturels, soustraire un nombre à 0 donne un résultat négatif, qui sort de l'ensemble." },
        { value: "a − a = 0 pour tout entier naturel a.", true: true, explanation: "Tout nombre soustrait à lui-même donne 0. C'est la définition de l'inverse additif." },
        { value: "La soustraction de deux entiers naturels est toujours un entier naturel.", true: false, explanation: "Faux : 4 − 9 donne un résultat négatif, qui n'est pas un entier naturel. L'ensemble des entiers naturels n'est pas stable par soustraction." }
      ]
    },
    4: {
      name: "Prérequis > Nombres entiers > Challenge 3 > Niveau 4 /4 : Traduction de phrases en expressions",
      questions: [
        { value: "« Soustraire 6 de 9 » se traduit par 9 − 6.", true: true, explanation: "« Soustraire b de a » signifie a − b. Ici, on soustrait 6 de 9, soit 9 − 6." },
        { value: "« Soustraire 6 de 9 » se traduit par 6 − 9.", true: false, explanation: "« Soustraire b de a » signifie a − b, pas b − a. La bonne traduction est 9 − 6, pas 6 − 9." },
        { value: "« 37 diminué de 24 » se traduit par 37 − 24.", true: true, explanation: "« a diminué de b » signifie qu'on retire b de a : a − b = 37 − 24." },
        { value: "« 13 de moins que 41 » se traduit par 41 − 13.", true: true, explanation: "« b de moins que a » signifie a − b. Ici, 41 est la référence, on lui enlève 13 : 41 − 13." },
        { value: "« 15 de moins que 4 » se traduit par 15 − 4.", true: false, explanation: "« b de moins que a » signifie a − b, pas b − a. La bonne traduction est 4 − 15." }
      ]
    },
    5: {
      name: "Prérequis > Nombres entiers > Challenge 3 > Bonus 1 : Sens concret de la soustraction",
      questions: [
        { value: "La soustraction permet de trouver la différence entre deux quantités.", true: true, explanation: "C'est le sens fondamental : soustraire permet de mesurer l'écart entre deux valeurs." },
        { value: "La soustraction permet de trouver ce qu'il manque pour atteindre un total.", true: true, explanation: "Par exemple, si John a 685 $ et veut 840 $, il calcule 840 − 685 pour savoir ce qu'il manque." },
        { value: "Connaître les tables d'addition suffit pour effectuer des soustractions.", true: true, explanation: "Puisque la soustraction est l'inverse de l'addition, connaître a + b = c permet de déduire c − b = a et c − a = b." }
      ]
    },
    6: {
      name: "Prérequis > Nombres entiers > Challenge 3 > Bonus 2 : Pièges fréquents",
      questions: [
        { value: "« La différence de 18 et 7 » donne le même résultat que « la différence de 7 et 18 ».", true: false, explanation: "La différence n'est pas commutative : 18 − 7 = 11, mais 7 − 18 donne un résultat négatif. Les deux expressions ne sont pas équivalentes." },
        { value: "« 28 de moins que 75 » est la même chose que « 75 moins 28 ».", true: true, explanation: "« b de moins que a » = a − b. Donc « 28 de moins que 75 » = 75 − 28, ce qui est bien « 75 moins 28 »." },
        { value: "Une soustraction peut toujours être reformulée comme une addition.", true: true, explanation: "a − b = a + (−b). Toute soustraction peut s'écrire comme l'addition de l'opposé du soustracteur." }
      ]
    }
  },
  answeredQuestions: {
    1: { name: "Vocabulaire de la soustraction", questions: [] },
    2: { name: "Lien entre addition et soustraction", questions: [] },
    3: { name: "Propriétés de la soustraction", questions: [] },
    4: { name: "Traduction de phrases en expressions", questions: [] },
    5: { name: "Sens concret de la soustraction", questions: [] },
    6: { name: "Pièges fréquents", questions: [] }
  }
},
{
  type: ELEMENT_TYPE.form,
  id: GOLEM_IDS.golem2.toString(),
  questionIndex: 0,
  formBlocks: [
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "0 + 13 = ?",
      answer: "13",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "13 + 0 = ?",
      answer: "13",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "45 + 33 = ?",
      answer: "78",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "37 + 22 = ?",
      answer: "59",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "71 + 28 = ?",
      answer: "99",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "43 + 53 = ?",
      answer: "96",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "26 + 59 = ?",
      answer: "85",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "168 + 325 = ?",
      answer: "493",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "584 + 277 = ?",
      answer: "861",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "775 + 369 = ?",
      answer: "1144",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "6358 + 492 = ?",
      answer: "6850",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "9184 + 578 = ?",
      answer: "9762",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "La somme de 13 et 18 = ?",
      answer: "31",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "68 augmenté de 25 = ?",
      answer: "93",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "250 de plus que 599 = ?",
      answer: "849",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Le total de 628 et 77 = ?",
      answer: "705",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "1482 ajouté à 915 = ?",
      answer: "2397",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Sophia : four (1100$) + micro-onde (250$) + lave-vaisselle (525$) = ?",
      answer: "1875",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Aiden : batte (299$) + casque (35$) + gant (68$) = ?",
      answer: "402",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Ethan : 14 + 19 + 12 + 25 + 68 miles = ?",
      answer: "138",
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "5 + 2 = ?", /* */
      answer: "7", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "15 + 16 = ?", /* */
      answer: "31", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "214 + 642 = ?", /* */
      answer: "856", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "438 + 113 = ?", /* */
      answer: "551", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "38 + 17 = ?", /* */
      answer: "55", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "64 + 78 = ?", /* */
      answer: "142", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "247 + 149 = ?", /* */
      answer: "396", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "175 + 648 = ?", /* */
      answer: "823", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "832 + 199 = ?", /* */
      answer: "1031", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "6,118 + 15,990 = ?", /* */
      answer: "22108", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "La somme de 12 et 19 = ?", /* */
      answer: "31", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "33 augmenté de 49 = ?", /* */
      answer: "82", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "115 de plus que 286 = ?", /* */
      answer: "401", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "La somme de 90 et 65 = ? (a: 145, b: 155, c: 165 => veuillez renseigner la lettre)", /* */
      answer: "b", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Chloe : 19 + 12 + 23 + 29 + 44 bouquets = ?", /* */
      answer: "127", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Taille de l'appartement : 238 + 120 + 156 + 196 + 100 + 132 + 225 = ?", /* */
      answer: "1167", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Poids total (lbs) : 175 + 192 + 148 + 169 + 205 + 181 + 225 = ?", /* */
      answer: "1295", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Périmètre du triangle en 'in' (14 + 12 + 18) = ?", /* */
      answer: "44", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Périmètre du rectangle en 'm' (21 + 7 + 21 + 7) = ? (a: 42, b: 56, c: 147 => veuillez renseigner la lettre)", /* */
      answer: "b", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Total des ventes de maisons d'Emma : 292,540$ + 505,875$ + 423,699$ = ? (a: 1,222,114$, b: 1,221,114$ => veuillez renseigner la lettre)", /* */
      answer: "a", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Calories du déjeuner de Paulette : salade (320) + sauce (170) + boisson (150) = ?", /* */
      answer: "640", /* */
      validated: false
    },
    {
      questionBlockType: questionBlockType.REGULAR_QUESTION,
      question: "Calories du dîner de Fred : poulet (420) + frites (230) + milkshake (580) = ?", /* */
      answer: "1230", /* */
      validated: false
    }
  ]
},
null,
null,
null,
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
