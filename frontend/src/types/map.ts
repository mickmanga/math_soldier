// MapElement DOIT rester un 'type' car c'est une Union de types
export type MapElement = FormElement | ChallengeElement | CharacterElement;

export interface FormElement {
   type: ELEMENT_TYPE;
   id: string;
   formBlocks: Array<QcmFormBlock | RegularFormBlock>;
   questionIndex: number;
}

export enum questionBlockType {
   REGULAR_QUESTION,
   QCM
}

export interface FormBlock {
   questionBlockType: questionBlockType;
   question: string;
   validated: boolean;
}

export interface QcmFormBlock extends FormBlock {
   answers: Array<any>;
   pickedAnswerIndex: number;
}

export interface RegularFormBlock extends FormBlock {
   answer: string;
}

export interface ChallengeElement {
   type: ELEMENT_TYPE;
   name: string;
   id: string;
   topScore: string; 
   questionBlocks: ChallengeQuestionsList;
   answeredQuestions: AnsweredChallengeQuestionsList;
}

interface ChallengeQuestionsList {
   [key: number]: ChallengeQuestionsSubList;
}

interface AnsweredChallengeQuestionsList {
   [key: number]: AnsweredChallengeQuestionsSublist;
}

interface ChallengeQuestionsSubList {
   name: string;
   questions: Array<ChallengeQuestion>; 
}

interface AnsweredChallengeQuestionsSublist {
   name: string;
   questions: Array<AnsweredChallengeQuestion>; 
}

interface ChallengeQuestion {
   value: string;
   true: boolean;
   explanation: string;
}

interface AnsweredChallengeQuestion extends ChallengeQuestion{
   correctAnswer: null; 
}

export interface CharacterElement {
   type: ELEMENT_TYPE;
   id: string;
   name: CHARACTER_ELEMENTS_NAMES;
}

export enum CHARACTER_ELEMENTS_NAMES {
   "golem_master",
   "mountain_god",
   "pike_man",
   "elves",
   "elves_and_dragon"
}

export enum HERO_MODES {
   normal,
   special
}

export enum ELEMENT_TYPE {
  "challenge",
  "form",
  "character",
}