export type MapElement = FormElement | ChallengeElement | CharacterElement;

export type FormElement = {
   type: ELEMENT_TYPE;
   id: string;
   formBlocks: Array<FormBlock>,
   questionIndex: number,
};

export type FormBlock = {
   question: string;
   answer: string;
   validated: boolean;
}

export type ChallengeElement = {
   type: ELEMENT_TYPE;
   name: string;
   id: string;
   topScore: string; 
   questions: Array<ChallengedQuestion>;
   answeredQuestions: Array<AnsweredChallengeQuestion>;
};

type ChallengedQuestion = {
  id: string, value: string, true: boolean,  explanation: string
};

type AnsweredChallengeQuestion = {
   questionId: string;
   correctAnswer: null;
}

export type CharacterElement = {
   type: ELEMENT_TYPE,
   id: string,
   name: CHARACTER_ELEMENTS_NAMES
};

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