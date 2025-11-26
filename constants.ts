import { Difficulty, Scenario, SentencePattern, Word } from "./types";

export const MOCK_WORDS: Word[] = [
  {
    id: 'w1',
    term: 'advocate',
    phonetic: '/ˈædvəkeɪt/',
    meaning: '提倡，拥护',
    level: Difficulty.B2,
    tags: ['Academic', 'Social'],
    collocations: ['strongly advocate', 'advocate for change', 'widely advocated'],
    exampleBasic: 'I think we should support this idea.',
    exampleB2: 'Many experts strongly advocate for the implementation of renewable energy sources.',
    mastered: false
  },
  {
    id: 'w2',
    term: 'subsequent',
    phonetic: '/ˈsʌbsɪkwənt/',
    meaning: '随后的，后来的',
    level: Difficulty.B2,
    tags: ['Academic', 'Logic'],
    collocations: ['subsequent years', 'subsequent events', 'subsequent analysis'],
    exampleBasic: 'The later meeting was better.',
    exampleB2: 'The initial failure led to significant improvements in subsequent versions of the product.',
    mastered: false
  },
  {
    id: 'w3',
    term: 'crucial',
    phonetic: '/ˈkruːʃl/',
    meaning: '至关重要的',
    level: Difficulty.Foundation,
    tags: ['Daily', 'Business'],
    collocations: ['play a crucial role', 'crucial factor', 'remain crucial'],
    exampleBasic: 'It is very important to time it right.',
    exampleB2: 'Timing plays a crucial role in the success of any marketing campaign.',
    mastered: false
  },
  {
    id: 'w4',
    term: 'implement',
    phonetic: '/ˈɪmplɪment/',
    meaning: '实施，执行',
    level: Difficulty.B2,
    tags: ['Business'],
    collocations: ['implement a policy', 'fully implemented', 'cost to implement'],
    exampleBasic: 'We need to do the plan.',
    exampleB2: 'The board decided to implement the new strategy immediately to boost revenue.',
    mastered: false
  },
  {
    id: 'w5',
    term: 'perspective',
    phonetic: '/pəˈspektɪv/',
    meaning: '观点，视角',
    level: Difficulty.B2,
    tags: ['Academic', 'Discussion'],
    collocations: ['from my perspective', 'broader perspective', 'gain a perspective'],
    exampleBasic: 'From my view, this is good.',
    exampleB2: 'From a historical perspective, this event is less significant than assumed.',
    mastered: false
  }
];

export const MOCK_SENTENCES: SentencePattern[] = [
  {
    id: 's1',
    pattern: "It is undeniable that...",
    function: "Strong Opinion",
    explanation: "Used to state a fact or opinion that is generally accepted as true.",
    example: "It is undeniable that technology has transformed the way we communicate.",
    tags: ["Academic", "Writing"]
  },
  {
    id: 's2',
    pattern: "While it is true that..., one must also consider...",
    function: "Contrast/Balance",
    explanation: "Used to acknowledge a counter-argument before presenting your main point.",
    example: "While it is true that remote work offers flexibility, one must also consider the loss of team cohesion.",
    tags: ["Debate", "Business"]
  },
  {
    id: 's3',
    pattern: "Regardless of..., it remains...",
    function: "Condition",
    explanation: "Used to show that something is true in spite of other factors.",
    example: "Regardless of the cost, it remains crucial to prioritize safety standards.",
    tags: ["Decision Making"]
  },
  {
    id: 's4',
    pattern: "The primary reason for... is that...",
    function: "Cause & Effect",
    explanation: "A structured way to introduce the main cause of a phenomenon.",
    example: "The primary reason for the delay is that the supply chain was disrupted.",
    tags: ["Business", "Reporting"]
  }
];

export const MOCK_SCENARIOS: Scenario[] = [
  {
    id: 'sc1',
    title: 'Workplace Conflict',
    category: 'Business',
    description: 'You disagree with a colleague about the timeline for a new project. Express your concerns politely but firmly.',
    initialPrompt: "Hi, I noticed you adjusted the project timeline again. I think we should stick to the original plan to ensure quality. What do you think?",
    role: "Colleague (Alex)",
    difficulty: 3
  },
  {
    id: 'sc2',
    title: 'Academic Debate',
    category: 'Academic',
    description: 'Discuss whether AI will replace human jobs. You need to argue that it will aid humans, not replace them.',
    initialPrompt: "Welcome to the seminar. Some argue that AI will make many professions obsolete within a decade. As a student, what is your stance on this?",
    role: "Professor Smith",
    difficulty: 4
  },
  {
    id: 'sc3',
    title: 'Returning an Item',
    category: 'Daily',
    description: 'You bought a jacket that has a defect. Explain the issue to the shop assistant and ask for a refund.',
    initialPrompt: "Good morning! Welcome to Zara. How can I help you today?",
    role: "Shop Assistant",
    difficulty: 2
  }
];