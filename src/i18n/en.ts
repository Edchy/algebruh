import type { Rarity } from '../content/cards';
import { type BikesText, bikesEn } from './bikes';
import type { MistakeType } from '../engine/mistakes';
import type { Section } from '../content/types';

export type FloorText = {
  title: string;
  /** What he learns on the floor, in plain words; shown next to "Floor 3" wherever a floor is named. */
  about: string;
  idea: string;
  /** The hook on the map card: a question that makes you curious. */
  teaser: string;
  /** One card per lesson card, max two short sentences. */
  cards: string[];
  altCards?: string[];
  hints: string[];
  /** The question under a yes/no or pick problem. */
  question?: string;
  /** Text for picture-card worked examples (Floor.watch). */
  watchCards?: string[];
  /** Speech-bubble texts used by lesson visuals. */
  bubbles?: string[];
  /** Answers to tap on quiz cards, by card index. */
  choices?: Record<number, string[]>;
  /** Quiz cards: why the right answer is right, by card index. */
  praise?: Record<number, string>;
  /** Quiz cards: a nudge after a miss, by card index. */
  miss?: Record<number, string>;
  mistakes?: Partial<Record<MistakeType, string>>;
};

export type Strings = {
  bikes: BikesText;
  lang: 'en' | 'sv';
  ui: {
    appName: string;
    next: string;
    tryAgain: string;
    ok: string;
    yes: string;
    no: string;
    floor: string;
    showLessonAgain: string;
    backToProblems: string;
    continue: string;
    language: string;
    startOver: string;
    startOverConfirm: string;
    cancel: string;
    delete: string;
    typeAnswer: string;
    correct: string;
    doorWrong: string;
    prev: string;
    start: string;
    resume: string;
    playAgain: string;
    cleared: string;
    youAreHere: string;
    startHere: string;
    close: string;
    toMap: string;
    ask: string;
    askTitle: string;
    askPlaceholder: string;
    send: string;
    thinking: string;
    chipSimpler: string;
    chipHint: string;
    chipWhyNot: string;
    why: string;
    warmDown: string;
    watchStart: string;
    moveQuestion: string;
    doMove: string;
    tipWrongLayer: string;
    xAlone: string;
    notQuite: string;
    openBagsQ: string;
    writeEq: string;
    checkQ: string;
    checkMiss: string;
    reviewIntro: string;
    forParents: string;
    soundOn: string;
    soundOff: string;
    collection: string;
    newCard: string;
    back: string;
    /** Rotating praise after a right answer in practice. */
    praise: string[];
    streak: string;
  };
  welcome: { title: string; cards: string[]; start: string };
  parent: Record<'title'|'note'|'floor'|'answers'|'right'|'tricky'|'none'|'here'|'points'|'cleared'|'latest'|'answer'|'problem'|'when'|'ok'|'miss', string>;
  cards: Record<'title' | 'count' | 'left' | 'again' | 'hint' | 'ultimateTitle' | 'ultimateLine', string> & { rarity: Record<Rarity, string> };
  mistakeNames: Record<MistakeType, string>;
  stageIntro: { watch: string; practice: string; door: string; warmup: string };
  steps: Record<string, string>;
  action: { both: string; left: string; right: string; different: string };
  stories: Record<string, string>;
  storyQuestions: Record<string, string>;
  mistakes: Record<MistakeType, string>;
  transition: { climb: string; climbBack: string; climbNext: string; drop: string; stay: string; replay: string; top: string };
  sections: Record<Section, string>;
  floors: FloorText[];
};

export const en: Strings = {
  bikes: bikesEn,
  lang: 'en',
  ui: {
    appName: 'Algebruh',
    next: 'Next',
    tryAgain: 'Try again',
    ok: 'OK',
    yes: 'Yes',
    no: 'No',
    floor: 'Floor',
    showLessonAgain: 'Show me the lesson again',
    backToProblems: 'Back to the problems',
    continue: 'Continue',
    language: 'Svenska',
    startOver: 'Start over',
    startOverConfirm: 'Start again from the ground floor?',
    cancel: 'Cancel',
    delete: 'Delete',
    typeAnswer: 'Type your answer',
    correct: 'Yes!',
    doorWrong: 'Not this one. On to the next.',
    prev: 'Back',
    start: 'Start',
    resume: 'Keep going',
    playAgain: 'Play it again',
    cleared: 'Cleared',
    youAreHere: 'You are here',
    startHere: 'Start here',
    close: 'Close',
    toMap: 'Back to the map',
    ask: 'Help',
    askTitle: 'What are you wondering?',
    askPlaceholder: 'Type your question…',
    send: 'Send',
    thinking: 'Thinking…',
    chipSimpler: 'Explain it another way',
    chipHint: 'Give me a hint',
    chipWhyNot: "Why didn't it fit?",
    why: 'Why?',
    warmDown: 'Warm up one floor down',
    watchStart: 'Watch how we solve it.',
    moveQuestion: 'What do you do to both sides?',
    doMove: 'Do it to both sides',
    tipWrongLayer: 'That worked! Next time, undo the plus or minus first.',
    xAlone: 'x is alone!',
    notQuite: 'Not quite. Look again!',
    openBagsQ: 'Empty the bags first. What do you get?',
    writeEq: 'Write it as an equation.',
    checkQ: 'Check the answer! Put {x} in place of x in {side}. What do you get?',
    checkMiss: 'Not quite. Work out {expr}.',
    reviewIntro: 'First a quick review from floor {n}: {title}.',
    forParents: 'Stats',
    soundOn: 'Sound on',
    soundOff: 'Sound off',
    collection: 'Collection',
    newCard: 'New card: {name}!',
    back: 'Back',
    praise: ['Nice!', 'Exactly!', 'Good thinking!', 'Spot on!', 'Yes, that fits!', 'Brilliant!'],
    streak: '{n} right in a row! You are on a roll.',
  },
  welcome: {
    title: 'Welcome to Algebruh!',
    cards: [
      'Here you learn algebra, one floor at a time.',
      'Each floor teaches you one new thing. Pass it and you climb up.',
      'Stuck? Tap Help and I will explain it another way.',
    ],
    start: 'Start climbing',
  },
  parent: {
    title: 'Stats',
    note: 'This shows the latest {n} answers. Older answers are not kept.',
    points: 'Points',
    cleared: 'Floors cleared',
    latest: 'Latest answers',
    answer: 'Answer',
    problem: 'Problem',
    when: 'When',
    ok: 'Right',
    miss: 'Miss',
    floor: 'Floor',
    answers: 'Answers',
    right: 'Right',
    tricky: 'Most common slip',
    none: 'No answers yet.',
    here: 'Here now',
  },
  cards: {
    title: 'Collection',
    count: '{n} of {total} cards',
    left: '{n} left to find',
    again: '{name} again! Now you have {n}.',
    hint: 'Clear a floor to get a card. Higher floors give a better chance at the rare ones.',
    rarity: { common: 'Common', uncommon: 'Uncommon', rare: 'Rare', epic: 'Epic', mythic: 'Mythic', legendary: 'Legendary', ultimate: 'Ultimate' },
    ultimateTitle: 'The ultimate card',
    ultimateLine: 'One chance in 10,000. And you got it.',
  },
  mistakeNames: {
    sameOperation: 'Did the same thing again, not the opposite',
    wrongLayer: 'Took the layers in reverse order',
    unhelpfulMove: 'A move that undoes nothing',
    stoppedEarly: 'Stopped one step early',
    forgotBag: 'Forgot to multiply everything in the bag',
    signSlip: 'The sign: plus or minus',
    minusMinus: 'Minus a minus',
    mixedTerms: 'Mixed boxes and numbers',
    multiplied: 'Multiplied where adding was needed',
    storyEquation: 'Wrote a story as the wrong equation',
    arithmeticSlip: 'Counting slip',
  },
  stageIntro: {
    watch: 'Watch one solved, step by step.',
    practice: 'Your turn. Hints are here if you need them.',
    door: 'Get 4 of 5 right to climb. No hints here.',
    warmup: 'Three quick ones, then back up you go.',
  },
  steps: {
    storyPlus: 'Take away the {a} new ones: {b} − {a} = {x}.',
    storyMinus: 'Put back the {a}: {b} + {a} = {x}.',
    storyChangeUp: 'From {a} up to {b} is {x}: {b} − {a} = {x}.',
    storyChangeDown: 'From {b} down to {a} is {x}: {b} − {a} = {x}.',
    storyTwoPlus: '{a} + {c} = {s} more came. Take them away: {b} − {s} = {x}.',
    storyTwoMixed: 'Go backwards from {b}: put back the {c} and take away the {a}. {b} + {c} − {a} = {x}.',
    riddleBox: 'The secret number becomes a box.',
    riddlePlus: '"I add {a}" becomes + {a}.',
    riddleMinus: '"I take away {a}" becomes − {a}.',
    riddleGet: '"and get {b}" becomes = {b}.',
    riddleDone: 'The whole riddle on one line:',
    countUp: 'What plus {a} makes {b}? Count up from {a} to {b}. That is {x}.',
    move: 'Undo the {undoes}. Do {move} on both sides.',
    moveX: 'Take {undoes} off both pans. Do {move} on both sides.',
    result: 'Now it is simpler.',
    check: 'Check: put {x} back in. Both sides are {value}.',
    leftWeighs: 'The left side is worth {v}.',
    rightWeighs: 'The right side is worth {v}.',
    sameWeight: 'Same on both sides. The scale is level.',
    notSameWeight: 'Not the same. The scale tips.',
    bothWeigh: 'At the start, both pans weigh {v}.',
    nowWeigh: 'Now the left weighs {l} and the right weighs {r}.',
    staysLevel: 'Still the same. It stays level.',
    tips: 'Not the same any more. The scale tips.',
    collectBoxes: 'Collect the boxes: {a}x and {b}x make {s}x.',
    collectMinus: 'Collect the boxes: {a}x minus {b}x makes {s}x.',
    collectKeep: 'The number {c} is not a box. It stays.',
    collectDone: 'Shorter:',
    bagCount: '{a} bags with {inner} in each.',
    bagOpen: 'Multiply everything in the bag by {a}: x becomes {a}x, and {b} becomes {ab}.',
    bagOpenFlip: 'Multiply everything in the bag by {a}: {b} becomes {ab}, and x becomes {a}x. The minus stays.',
    openBags: 'Empty the bags first:',
    startAt: 'Start at {a}.',
    stepDown: 'Go {n} steps down.',
    stepUp: 'Go {n} steps up.',
    landOn: 'You land on {r}.',
    minusMinus: 'Minus a minus becomes plus: {a} − (−{b}) becomes {a} + {b}.',
    signsSame: 'Two signs that are the same give plus.',
    signsDiff: 'Two different signs give minus.',
    product: '{a} · {b} = {p}, so the answer is {r}.',
    quotient: '{a} ÷ {b} = {p}, so the answer is {r}.',
  },
  action: {
    both: 'Take {n} off both pans.',
    left: 'Take {n} off the left pan only.',
    right: 'Take {n} off the right pan only.',
    different: 'Take {l} off the left pan and {r} off the right pan.',
  },
  stories: {
    shopPlus: 'An ice cream costs x kr. You buy {a} ice creams and a drink for {b} kr. You pay {r} kr.',
    jarsPlus: 'There are x marbles in each jar. You have {a} jars and {b} loose marbles. Together that is {r} marbles.',
    ticketsMinus: 'A cinema ticket costs x kr. You buy {a} tickets and get {b} kr off. You pay {r} kr.',
    cookiesMinus: 'There are x cookies on each plate. There are {a} plates on the table, and you eat {b} cookies. Now there are {r} cookies left.',
    partyBags: 'Each friend gets a bag with x sweets and {b} lollipops. There are {a} friends. Together that is {r} treats.',
    teams: 'Each team has x children and {b} grown-ups. There are {a} teams. Together that is {r} people.',
    goldGot: 'You had some gold coins. You got {a} more. Now you have {b}.',
    birdsCame: 'Some birds sat on a roof. {a} more came. Now there are {b}.',
    goldGave: 'You had some gold coins. You gave {a} away to a friend. Now you have {b}.',
    busOff: 'Some kids were on a bus. {a} got off. Now there are {b}.',
    coinsGot: 'You had some coins in your piggy bank. You got {a} more. Now you have {b}.',
    applesAte: 'There were some apples in a bowl. You ate {a}. Now there are {b} left.',
    goldGotSome: 'You had {a} gold coins. You got some more. Now you have {b}.',
    busOnSome: 'There were {a} kids on a bus. Some got on. Now there are {b}.',
    coinsGotSome: 'You had {a} coins in your piggy bank. You got some more. Now you have {b}.',
    goldGaveSome: 'You had {b} gold coins. You gave some away. Now you have {a}.',
    birdsFlewSome: 'There were {b} birds on a roof. Some flew away. Now there are {a}.',
    applesAteSome: 'There were {b} apples in a bowl. You ate some. Now there are {a} left.',
    goldGotTwice: 'You had some gold coins. You got {a} and then {c} more. Now you have {b}.',
    birdsCameTwice: 'Some birds sat on a roof. First {a} more came, then {c} more. Now there are {b}.',
    busOnOff: 'Some kids were on a bus. {a} got on and {c} got off. Now there are {b}.',
    goldGotGave: 'You had some gold coins. You got {a} and gave {c} away. Now you have {b}.',
    riddleAdd: 'I am thinking of a number. I add {a} and get {b}.',
    riddleTake: 'I am thinking of a number. I take away {a} and get {b}.',
  },
  storyQuestions: {
    goldGot: 'How many did you have at first?',
    birdsCame: 'How many sat there at first?',
    goldGave: 'How many did you have at first?',
    busOff: 'How many were on the bus at first?',
    coinsGot: 'How many coins did you have at first?',
    applesAte: 'How many apples were there at first?',
    goldGotSome: 'How many did you get?',
    busOnSome: 'How many got on?',
    coinsGotSome: 'How many coins did you get?',
    goldGaveSome: 'How many did you give away?',
    birdsFlewSome: 'How many flew away?',
    applesAteSome: 'How many did you eat?',
    goldGotTwice: 'How many did you have at first?',
    birdsCameTwice: 'How many sat there at first?',
    busOnOff: 'How many were on the bus at first?',
    goldGotGave: 'How many did you have at first?',
  },
  mistakes: {
    sameOperation: 'That does the same thing again instead of undoing it. Try the opposite.',
    wrongLayer: 'Start with the outside layer: the plus or minus.',
    unhelpfulMove: 'That move does not undo anything next to x yet.',
    stoppedEarly: 'So close! There is one more layer around x.',
    forgotBag: 'Every item in the bag gets multiplied, not only the first.',
    signSlip: 'Look at the sign again. Is it above or below zero?',
    minusMinus: 'Taking away a debt makes you richer.',
    mixedTerms: 'Boxes and plain numbers can not be added together. The number without x stays on its own.',
    multiplied: 'Add the boxes, do not multiply them. 2 boxes and 3 boxes make 5 boxes.',
    storyEquation: 'Not quite. Read one sentence at a time: what is x, how many times is it there, and what does it all make together?',
    arithmeticSlip: 'Not quite yet. Check your counting and try again.',
  },
  transition: {
    climb: 'Floor {n} cleared!',
    climbBack: 'Warm-up done. Here we go again!',
    climbNext: 'Next',
    drop: "Warm-up time. You'll be back up in no time.",
    stay: "Let's take this floor step by step.",
    replay: "Let's look at it a new way.",
    top: 'You reached the top of the tower! You can solve equations the way al-Khwarizmi did, and more.',
  },
  sections: { why: 'Why?', box: 'The box', balance: 'The balance', boxes: 'Boxes everywhere', belowZero: 'Below zero' },
  floors: [
    {
      title: 'Hidden numbers',
      about: 'Find numbers that are missing',
      idea: 'Sometimes a number is missing. You can find it.',
      teaser: 'A number is hiding. Can you work out which one?',
      cards: [
        'You have 3 gold coins.',
        'Your friend gives you some more coins while your eyes are closed.',
        'Now you have 8 coins. How many did your friend give you?',
        'Your eyes were closed, so you never saw how many coins you got. But you knew two things: you had 3 coins, and now you have 8.',
        'Still, you worked out that you got 5 coins. That was the number hidden from you!',
        'That is what algebra is: working out a hidden number from what you know. And you can already do it!',
        'Here is a treasure chest. It is locked, and it can hold any number of coins.',
        'How many coins are in the chest?',
        'Your friend has looked in the chest and knows the answer. But instead of telling you, your friend gives you a riddle.',
        'This is what your friend says. The riddle is a clue that helps you work out the hidden number.',
        'This is the riddle as a picture: your friend\'s 2 coins and the coins in the chest make 6. How many coins are in the chest?',
        'Your friend opens the chest: 4 coins! The riddle helped you find the hidden number.',
        'This is how you found it: take your friend\'s 2 coins away from the 6. That leaves 4, and those are the coins in the chest.',
        'When you get 2 more coins, we write + 2. Plus means something is added.',
        'Take the same 2 coins away again, and we write − 2. Now you have 4 coins, the same as before!',
        'You get 3 more coins. How do you undo that?',
        'You give away 4 coins. How do you undo that?',
        'Plus 2 and then minus 2: you are back at 4 coins. Minus undoes plus, and plus undoes minus!',
        'You have 6 points in a game and need 10 to win. How many more points do you need?',
        'You have 30 kr and want a game that costs 50 kr. How much is missing?',
        'A film that is 2 hours long ends at 19:00. When did it start?',
        'Hidden numbers are everywhere. Now let us practise finding them!',
      ],
      choices: { 2: ['4', '5', '11'], 7: ['2', '5', 'We can not know'], 10: ['3', '4', '8'], 15: ['Get 3 more (+ 3)', 'Take 3 away (− 3)', 'Take 6 away (− 6)'], 16: ['Give 4 more away (− 4)', 'Get the 4 back (+ 4)', 'Get 8 (+ 8)'], 18: ['3', '4', '16'], 19: ['20 kr', '80 kr', '30 kr'], 20: ['17:00', '21:00', '19:00'] },
      praise: {
        2: 'Nice! 3 coins and 5 more make 8, so you got 5.',
        7: 'Exactly! The chest is locked, so the number is hidden.',
        10: 'Yes! 2 coins and 4 coins make 6. You cracked the riddle!',
        15: 'Spot on! − 3 takes away the 3 coins that came.',
        16: 'Good thinking! + 4 gives back the 4 coins you gave away.',
        18: 'Exactly! From 6 up to 10 is 4 steps.',
        19: 'Nice! 30 kr and 20 kr more make 50 kr.',
        20: 'You thought backwards! 2 hours before 19:00 is 17:00.',
      },
      miss: {
        2: 'Count from 3 up to 8. How many steps is that?',
        7: 'Can you see inside the chest? It could be any number.',
        10: '2 and which number make 6?',
        15: '3 coins came. How do you get rid of them again?',
        16: '4 coins went away. How do you get them back?',
        18: 'Count from 6 up to 10.',
        19: 'How much do you add to 30 to get 50?',
        20: 'The film ended at 19:00. Go 2 hours back.',
      },
      watchCards: [
        'A new treasure chest! How many coins are in it?',
        'Your friend\'s riddle: “I have 2 coins. If I add the coins from the chest …”',
        '“… I have 5 coins.”',
        'Take your friend\'s 2 coins away from the 5. That leaves 3, so the chest has 3 coins!',
        'Check: 2 and 3 make 5. It fits!',
      ],
      bubbles: ['I have 2 coins. If I open the chest and add its coins to mine, I will have 6 coins!'],
      altCards: [
        'Some marbles hide under this cup. You can not see how many.',
        'The cup and 2 more marbles make 5 in all.',
        'Take away the 2 you can see from 5. So 3 are hiding.',
        'Finding hidden numbers like this is what algebra is about.',
      ],
      hints: ['Think about what changed. Undo it.', 'Got more? Take them away again. Gave some away? Put them back.'],
      mistakes: { sameOperation: 'Think backwards: undo what happened. Then you get how many there were at first.' },
    },
    {
      title: 'Write it short',
      about: 'Write a riddle with maths signs',
      idea: 'A riddle can be written on one line with a box.',
      teaser: 'Who came up with algebra? And how do you write a riddle short?',
      cards: [
        'This is al-Khwarizmi. He lived in Baghdad about 1200 years ago.',
        'He worked in the House of Wisdom, a huge library. Scholars from many lands met there.',
        'People needed to share land, money and camels fairly. Their problems often had a hidden number.',
        'Al-Khwarizmi wrote a book about finding such numbers. It was called al-jabr, which means “putting back together”.',
        'The word al-jabr became our word algebra. And his name became the word algorithm!',
        'But he wrote everything in words, with no signs like + and =. It took a long time to read!',
        'The sign = means “is the same amount as”. Both sides are worth the same.',
        'Is this true?',
        'Here is a number riddle the old way, in words. Now let us write it short!',
        'We draw the secret number as a box with a lid.',
        'Now the whole riddle fits on one line: box plus 3 is 7.',
        'Taking away works too. "I take away 2 and get 5" becomes box − 2 = 5.',
      ],
      bubbles: ['I am thinking of a number. I add 3 and get 7.', 'A number and three more is the same amount as seven.'],
      choices: { 7: ['Yes', 'No'] },
      praise: {
        7: 'Yes! Both sides are 7, so they are the same amount.',
      },
      miss: {
        7: 'Work out 3 + 4. Is it the same as 7?',
      },
      hints: ['Start with the box. Then read the riddle one part at a time.', 'Add means +. Take away means −.'],
      question: 'Which one is the riddle?',
      mistakes: {
        sameOperation: 'Look at the words again. Add means +, take away means −.',
        arithmeticSlip: 'Read the riddle one part at a time. Which number comes first?',
      },
    },
    {
      title: 'The box',
      about: 'Work out the number in the box',
      idea: 'Find the number hiding in the box.',
      teaser: 'What is hiding in the box?',
      cards: [
        'Now let us find what is in the box. Box plus 3 makes 7.',
        'Count up from 3 to 7: 4, 5, 6, 7. That is 4 steps.',
        'Put 4 in the box to check. 4 + 3 = 7, it fits!',
      ],
      hints: ['Count up from the number you can see to the total.', 'Try a number in the box. Do both sides match?'],
      question: 'What is in the box?',
      mistakes: { sameOperation: 'You added both numbers. The box must be smaller than the total.' },
    },
    {
      title: 'Meet x',
      about: 'Get to know the letter x',
      idea: 'A letter is a box with a name.',
      teaser: 'Why does maths have letters in it? Find out here.',
      cards: [
        'Drawing boxes takes time. So we give the box a name: x.',
        'x + 3 = 7 means the same as box + 3 = 7.',
        'Here x is 4. In another problem, x can be a different number.',
      ],
      hints: ['x is the box. Which number fits?', 'Try a choice in place of x. Does it make the total?'],
      question: 'What is x?',
      mistakes: { sameOperation: 'You added both numbers. x must be smaller than the total.' },
    },
    {
      title: 'The equals sign',
      about: 'What the equals sign means',
      idea: '= means both sides weigh the same.',
      teaser: 'What does = really mean?',
      cards: [
        'This is a balance scale. When both pans weigh the same, it stays level.',
        '4 + 3 on one side, 7 on the other. Same weight, so it stays level.',
        '4 + 3 and 8 are not the same. The scale tips.',
        'The = sign means the scale is level. Both sides are worth the same.',
      ],
      hints: ['Work out each side on its own.', 'Are both sides the same number?'],
      question: 'Is the scale level?',
    },
    {
      title: 'Same on both sides',
      about: 'Do the same on both sides',
      idea: 'Change one side, change the other.',
      teaser: 'How do you keep a scale level?',
      cards: [
        'The scale is level. 5 marbles and 3 marbles weigh the same as 8 marbles.',
        'Take 3 marbles off the left pan only. Now the scale tips.',
        'Take 3 marbles off both pans instead. Now there are 5 marbles in each, and the scale stays level!',
        'We write that as − 3 on both sides. The rule: do the same thing to both sides.',
      ],
      hints: ['Is the same amount taken off both pans?', 'Work out what each pan weighs after.'],
      question: 'Does the scale stay level?',
    },
    {
      title: 'Undo plus',
      about: 'Solve equations with plus',
      idea: 'Remove + 5 by doing − 5.',
      teaser: 'Get x alone with an undo button.',
      cards: [
        'A box and 3 marbles weigh the same as 7 marbles. How many marbles are in the box?',
        'Take 3 marbles off both pans. The scale stays level, and the box is alone.',
        'Now the box weighs the same as the marbles on the right. How many marbles are in the box?',
        'Taking 3 marbles off both pans is written − 3 on both sides. On the left 3 − 3 = 0, so only x is left, and on the right 7 − 3 = 4.',
        'Check in x + 3 = 7: swap x for 4. Then it says 4 + 3 = 7, and that fits.',
        'A new scale: x + 5 = 12. How many marbles do you take off both pans?',
      ],
      choices: { 2: ['4', '7', '10'], 5: ['5 marbles', '12 marbles', '1 marble'] },
      praise: {
        2: 'Yes! The box weighs the same as 4 marbles, so x = 4.',
        5: 'Exactly! Take the 5 loose marbles off both sides, and the box is alone.',
      },
      miss: {
        2: 'Count the marbles in the right pan. The box weighs the same.',
        5: 'How many loose marbles lie next to the box?',
      },
      hints: ['What is added to x? Undo it with minus.', 'Take the same off both sides.'],
      mistakes: { sameOperation: 'Adding more takes you further away. Plus is undone by minus.' },
    },
    {
      title: 'Undo minus',
      about: 'Solve equations with minus',
      idea: 'Remove − 4 by doing + 4.',
      teaser: 'Put back what was taken away.',
      cards: [
        'There are some marbles in the box. You take out 2 marbles and give them to a friend.',
        'Now there are 5 marbles left in the box. We write that as x − 2 = 5.',
        'Your friend gives the 2 marbles back. How many marbles were in the box at the start?',
        'Putting 2 marbles back is written + 2 on both sides. On the left − 2 + 2 = 0, so only x is left, and on the right 5 + 2 = 7.',
        'Check in x − 2 = 5: swap x for 7. Then it says 7 − 2 = 5, and that fits.',
        'What do you do to both sides here?',
      ],
      choices: { 2: ['7', '3', '5'], 5: ['+ 4', '− 4', '+ 10'] },
      praise: {
        2: 'Yes! 5 marbles and the 2 that came back make 7.',
        5: 'Exactly! 4 was taken away, so you put 4 back: x = 14.',
      },
      miss: {
        2: 'Add the 5 marbles in the box and the 2 that came back.',
        5: 'Something was taken from x. How do you put it back?',
      },
      hints: ['What is taken away from x? Put it back with plus.', 'Add the same to both sides.'],
      mistakes: { sameOperation: 'Taking away more takes you further away. Minus is undone by plus.' },
    },
    {
      title: 'Many boxes',
      about: 'Solve equations with times',
      idea: '3x means three boxes.',
      teaser: 'What does 3x mean?',
      cards: [
        'Three boxes, all alike. They all hide the same number of marbles.',
        'The 3 boxes weigh the same as 12 marbles. We write that as 3x = 12.',
        'Share the 12 marbles fairly among the 3 boxes. How many does each box get?',
        'Each box gets 4 marbles. So x = 4.',
        'Sharing fairly among 3 boxes is written ÷ 3 on both sides. On the left 3 boxes divided by 3 is one box, x, and on the right 12 ÷ 3 = 4.',
        '2 boxes weigh the same as 10 marbles. What do you divide by?',
      ],
      choices: { 2: ['4', '9', '36'], 5: ['2', '10', '5'] },
      praise: {
        2: 'Yes! 12 marbles shared by 3 boxes is 4 in each.',
        5: 'Exactly! There are 2 boxes, so you divide by 2: x = 5.',
      },
      miss: {
        2: 'Put one marble at a time in each box until the marbles run out.',
        5: 'How many boxes are in the left pan?',
      },
      hints: ['How many boxes are there? Divide by that.', 'Divide both sides by the same number.'],
      mistakes: {
        sameOperation: 'Times makes it bigger. Times is undone by divide.',
        unhelpfulMove: '3x means 3 times x, not 3 plus x. Undo times with divide.',
      },
    },
    {
      title: 'Undo divide',
      about: 'Solve equations with division',
      idea: 'Remove ÷ 4 by doing × 4.',
      teaser: 'Put back together what was shared.',
      cards: [
        'There were some marbles in the box. You shared them fairly among 4 friends.',
        'Here are the 4 friends\' piles, with 3 marbles in each. We write that as x ÷ 4 = 3.',
        'How many marbles were in the box at the start?',
        'Put the 4 piles together again: 4 · 3 = 12 marbles.',
        'Putting the 4 piles together is written · 4 on both sides. On the left that makes the whole box again, x, and on the right 3 · 4 = 12.',
        'What do you do to both sides here?',
      ],
      choices: { 2: ['12', '7', '3'], 5: ['· 2', '÷ 2', '· 5'] },
      praise: {
        2: 'Yes! 4 piles with 3 marbles in each make 12.',
        5: 'Exactly! x was split in 2, so you multiply by 2: x = 10.',
      },
      miss: {
        2: 'Count all the marbles in the 4 piles.',
        5: 'x was divided by something. How do you put it back together?',
      },
      hints: ['What is x divided by? Undo it with times.', 'Multiply both sides by the same number.'],
      mistakes: {
        sameOperation: 'Dividing again makes it smaller. Divide is undone by times.',
        unhelpfulMove: 'x is divided, not taken away. Undo divide with times.',
      },
    },
    {
      title: 'Two layers',
      about: 'Solve equations in two steps',
      idea: 'Unwrap from the outside in.',
      teaser: 'Unwrap x like a present.',
      cards: [
        '2 boxes and 1 marble weigh the same as 9 marbles.',
        'First take the loose marble off both pans. Now 2 boxes weigh the same as 8 marbles.',
        'Share the 8 marbles fairly between the 2 boxes. How many marbles are in each box?',
        'Taking the marble off both pans is written − 1 on both sides. Now it is 2x = 8.',
        'Then ÷ 2 on both sides: x = 4. Loose marbles first, divide last.',
        'What do you do first here?',
        'Here there is a minus instead: 3x − 4 = 11. What do you do first?',
        'Equations are everywhere. An ice cream costs x kr, and 3 ice creams plus a drink for 5 kr cost 26 kr: 3x + 5 = 26.',
      ],
      choices: { 2: ['4', '8', '6'], 5: ['− 2', '÷ 3', '− 11'], 6: ['+ 4', '− 4', '÷ 3'] },
      praise: {
        2: 'Yes! 8 marbles in 2 boxes is 4 in each.',
        5: 'Exactly! Take the 2 loose marbles off first. Then divide by 3.',
        6: 'Yes! Minus is undone with plus: + 4 on both sides. Then you divide by 3.',
      },
      miss: {
        2: 'Share 8 marbles into 2 equal piles.',
        5: 'What lies loose next to the boxes? Take that off first.',
        6: 'Here 4 has been taken away. How do you put it back?',
      },
      hints: ['First undo the plus or minus.', 'Then undo the times.'],
      mistakes: {
        wrongLayer: 'Unwrap the outside layer first: the plus or minus.',
        stoppedEarly: 'One layer is off. There is still a times around x.',
      },
    },
    {
      title: 'Collect boxes',
      about: 'Add boxes together, like 2x + 3x',
      idea: 'Boxes of the same kind add up: 2x + 3x = 5x.',
      teaser: 'Can you add boxes together?',
      cards: [
        'Here are 2 boxes and 3 more boxes. All the boxes hide the same number, x.',
        'Put all the boxes in one pile. Now you have 5 boxes.',
        'With x we write it like this: 2x + 3x = 5x. Each x is one box.',
        'How many boxes is 4x + 2x?',
        'Now there are 4 marbles too. Marbles are not boxes, so they stay on their own.',
        'So 2x + 3x + 4 gets shorter like this: 5x + 4.',
        'Here x stands alone, and that means 1 box. How do you write 3x + 2 + x shorter?',
        'You have 5 boxes and take away 2. What is 5x − 2x?',
        'A minus between boxes means you take boxes away: 5x − 2x = 3x.',
      ],
      choices: { 3: ['6x', '8x', '42x'], 6: ['4x + 2', '6x', '3x + 3'], 7: ['3x', '7x', '3'] },
      praise: {
        3: 'Yes! 4 boxes and 2 boxes make 6 boxes: 6x.',
        6: 'Nice! 3 boxes and 1 box make 4x, and the 2 marbles stay.',
        7: 'Yes! 5 boxes minus 2 boxes is 3 boxes: 3x.',
      },
      miss: {
        3: 'Count the boxes: 4 of them and 2 more.',
        6: 'Collect the boxes on their own and the marbles on their own.',
        7: 'Count the boxes that are left when 2 are gone.',
      },
      hints: ['Count the boxes first. Then the numbers without x.', 'Boxes and plain numbers do not add together.'],
      question: 'Which one is the same, only shorter?',
      mistakes: {
        mixedTerms: 'The number without x is not a box. It stays on its own.',
        multiplied: 'Add the boxes, do not multiply them. 2 boxes and 3 boxes make 5 boxes.',
        arithmeticSlip: 'Count the boxes again, one pile at a time.',
      },
    },
    {
      title: 'Boxes on both sides',
      about: 'Solve equations with x on both sides',
      idea: 'Take the same number of boxes off both pans.',
      teaser: 'Boxes in both pans. What now?',
      cards: [
        'Now there are boxes in both pans. 5 boxes and 2 marbles weigh the same as 3 boxes and 10 marbles.',
        'Take 3 boxes off both pans. The scale is still level!',
        'We write that as − 3x on both sides. Now there are boxes on the left only.',
        'Here is a new scale. What do you take off both sides first?',
        'Now it looks like the ones you can already solve. Take away 2 and divide by 2: x = 4.',
        'Here most of the boxes are on the right. What do you take off both sides first?',
        'Then x ends up on the right: 4 = x. That means the same as x = 4.',
        'Here the box has been taken away: 10 − x = 4. Put it back with + x on both sides, and you get 10 = 4 + x.',
        'What do you do now to get x alone?',
      ],
      choices: { 3: ['− x', '− 4x', '+ x'], 5: ['− 2x', '− 4x', '− 9'], 8: ['− 4', '+ 4', '− 10'] },
      praise: {
        3: 'Exactly! Take off the smaller pile of boxes, so boxes are left on the left only.',
        5: 'Yes! Take off the smaller pile, 2 boxes. Then there are boxes left only on the right: 9 = 2x + 1.',
        8: 'Yes! 10 − 4 = 6, so 6 = x. Check: 10 − 6 = 4.',
      },
      miss: {
        3: 'Which pan has fewer boxes? Take that many boxes off both.',
        5: 'Which pan has fewer boxes? Take that many off both.',
        8: 'There is a 4 next to x. Take it off both sides.',
      },
      hints: ['Take the smaller pile of boxes off both sides.', 'Then solve as usual: plus or minus first, divide last.'],
      mistakes: {
        sameOperation: 'Adding boxes makes it harder. Take boxes off both sides.',
        unhelpfulMove: 'Start by taking the boxes on the right off both pans.',
      },
    },
    {
      title: 'Bags',
      about: 'Work with bags, like 3(x + 2)',
      idea: '3(x + 2) means 3 bags with x + 2 in each.',
      teaser: 'What is in the bags?',
      cards: [
        'Here is a paper bag. Inside are a box and 2 marbles: x + 2.',
        'Here are 3 bags that are all the same. We write that as 3(x + 2).',
        'Empty all the bags. Now you have 3 boxes and 6 marbles: 3x + 6.',
        'Why did we get 6 marbles and not 2?',
        'The number in front of the bag multiplies everything in the bag. The box and the marbles.',
        'Here are 2 bags with a box and 4 marbles in each. What is 2(x + 4)?',
        'There can be a minus in the bag too: x − 2. The number in front multiplies both, and the minus sign stays: 3x − 6.',
        'What is 2(x − 5)?',
        'x can come last in the bag too: 2(5 − x). Multiply both by 2 and keep the minus: 10 − 2x.',
      ],
      choices: { 3: ['Each bag has 2 marbles', 'It says 6 on the bag', 'We added 4 marbles'], 5: ['2x + 8', '2x + 4', 'x + 8'], 7: ['2x − 10', '2x − 5', '2x + 10'] },
      praise: {
        3: 'Yes! 3 bags with 2 marbles in each make 6 marbles.',
        5: 'Nice! 2 boxes, and 2 times 4 marbles: 2x + 8.',
        7: 'Nice! 2 times x and 2 times 5, with the minus between: 2x − 10.',
      },
      miss: {
        3: 'How many marbles are in each bag? And how many bags are there?',
        5: 'Multiply both the box and the marbles by 2.',
        7: 'Multiply both x and 5 by 2. The minus sign stays.',
      },
      hints: ['The number in front of the bag is how many bags there are.', 'Multiply both x and the number inside the bag.'],
      question: 'What do you get when you empty the bags?',
      mistakes: {
        forgotBag: 'Every bag has marbles in it. Multiply the marbles too, not only the box.',
        signSlip: 'Look at the sign inside the bag. Is it plus or minus?',
        arithmeticSlip: 'Count one bag at a time and add them up.',
      },
    },
    {
      title: 'Bags on the scale',
      about: 'Solve equations with bags',
      idea: 'Open the bags first, then solve.',
      teaser: 'Bags on the scale: open them first!',
      cards: [
        'Now the bags are on the scale. 3 bags with x + 2 in each weigh 21.',
        'Start by emptying the bags: 3(x + 2) becomes 3x + 6. The scale stays level.',
        'Then solve as usual. Take 6 off both sides: 3x = 15.',
        'Divide both sides by 3: x = 5. Check: 3 bags with 5 + 2 in each make 21!',
        'Here is a new scale. What do you do first?',
        'Each friend gets a bag with x sweets and 2 lollipops. 4 friends get 20 treats together: 4(x + 2) = 20.',
      ],
      choices: { 4: ['Empty the bags', 'Divide by 2', 'Take away 10'] },
      praise: {
        4: 'Exactly! Empty the bags first, then you can see everything on the scale.',
      },
      miss: {
        4: 'What is wrapped up has to come out first. What is wrapped up here?',
      },
      hints: ['Empty the bags first.', 'Then: boxes off both sides, plus and minus, and divide last.'],
      mistakes: {
        forgotBag: 'Multiply both the box and the marbles in the bag.',
        sameOperation: 'That does the same thing again instead of undoing it. Try the opposite.',
        unhelpfulMove: 'Take the boxes on the right off first, or the plus and minus.',
      },
    },
    {
      title: 'Below zero',
      about: 'Work with numbers below zero',
      idea: 'Numbers go on below zero.',
      teaser: 'Can it get colder than zero?',
      cards: [
        'It is 2 degrees outside.',
        'In the evening it gets 2 degrees colder. The thermometer shows 0.',
        'In the middle of the night it gets 3 degrees colder still. Now it is below zero: −3 degrees.',
        'Numbers go on below zero. −3 means 3 steps below zero.',
        'It is 1 degree and gets 4 degrees colder. How warm is it then?',
        'We write that as 2 − 5 = −3. You go 5 steps down from 2.',
        'It goes up as well. It is −4 degrees and gets 2 degrees warmer: −4 + 2 = −2.',
        'It is −2 degrees and gets 3 degrees colder. How warm is it then?',
      ],
      choices: { 4: ['−3', '3', '−5'], 7: ['−5', '1', '−1'] },
      praise: {
        4: 'Yes! 1 step down to 0, and 3 more steps: −3 degrees.',
        7: 'Yes! 3 steps down from −2 is −5. We write that as −2 − 3 = −5.',
      },
      miss: {
        4: 'Go one step at a time on the number line: 1, 0, and on down.',
        7: 'Start at −2 and go 3 steps down.',
      },
      hints: ['Start at the first number. Minus means steps down.', 'Count the steps down to 0, then the rest below zero.'],
      question: 'What is it?',
      mistakes: {
        signSlip: 'You have the right number of steps, but the answer is below zero. Remember the minus sign!',
        sameOperation: 'Minus means steps down, not up.',
        arithmeticSlip: 'Count the steps on the number line again, one at a time.',
      },
    },
    {
      title: 'Minus a minus',
      about: 'Take away a negative number',
      idea: 'Taking away a debt makes you richer.',
      teaser: 'How can a minus make you richer?',
      cards: [
        'You have 5 kr in your wallet.',
        'But you owe your friend 3 kr. We write a debt with minus: −3 kr.',
        'So really you are only worth 2 kr: 5 + (−3) = 2.',
        'Now your friend says: you do not have to pay it back! The debt is taken away.',
        'You were worth 2 kr, and the 3 kr debt was taken away. How much are you worth now?',
        'Taking away a debt is like getting money. Minus a minus becomes plus: 2 − (−3) = 2 + 3.',
        'You are worth −4 kr, and a debt of 6 kr is taken away. How much are you worth now?',
      ],
      choices: { 4: ['5 kr', '−1 kr', '2 kr'], 6: ['2 kr', '−10 kr', '−2 kr'] },
      praise: {
        4: 'Yes! Taking away a debt makes you richer: 2 − (−3) = 5.',
        6: 'Yes! −4 − (−6) = −4 + 6 = 2 kr.',
      },
      miss: {
        4: 'The 3 kr debt went away. Do you have more or less now?',
        6: 'Minus a minus becomes plus. Work out −4 + 6.',
      },
      hints: ['Minus a minus becomes plus.', 'Write it again: 4 − (−6) becomes 4 + 6.'],
      question: 'What is it?',
      mistakes: {
        minusMinus: 'Taking away a debt makes you richer. Minus a minus becomes plus.',
        signSlip: 'Look at the sign again. Is the answer above or below zero?',
        arithmeticSlip: 'Turn minus a minus into plus, and work it out again.',
      },
    },
    {
      title: 'Signs when multiplying',
      about: 'Multiply with negative numbers',
      idea: 'Same signs give plus, different signs give minus.',
      teaser: 'Why is minus times minus plus?',
      cards: [
        '3 · 2 means 3 jumps of 2 steps each, to the right. You land on 6.',
        '3 · (−2) means the same jumps, but to the left. You land on −6.',
        'A minus sign means: turn around. Then you jump the other way.',
        '(−3) · (−2) has two minus signs. You turn around twice and face right again: 6.',
        'What is (−4) · 2?',
        'What is (−3) · (−5)?',
        'The rule: two signs that are the same give plus. Two different signs give minus.',
        'Dividing follows the same rule. (−12) ÷ 3 = −4, because (−4) · 3 = −12.',
        'What is 18 ÷ (−3)?',
      ],
      choices: { 4: ['−8', '8', '−6'], 5: ['15', '−15', '−8'], 8: ['−6', '6', '−15'] },
      praise: {
        4: 'Exactly! One minus: you turn around once. 4 · 2 = 8, to the left: −8.',
        5: 'Yes! Two minuses: you turn around twice and face right again. 15!',
        8: 'Yes! Different signs give minus: −6. Check: (−6) · (−3) = 18.',
      },
      miss: {
        4: 'Count the minus signs. One minus means you jump to the left.',
        5: 'Two minus signs: turn around, and turn around again. Which way are you facing now?',
        8: 'Count the minus signs. There is one, so is the answer plus or minus?',
      },
      hints: ['Count the minus signs first.', 'Two minuses make plus. One minus makes minus.'],
      question: 'What is it?',
      mistakes: {
        signSlip: 'Count the minus signs. Two minuses make plus, one minus makes minus.',
        arithmeticSlip: 'The sign may be right, but work out the times again.',
      },
    },
    {
      title: 'Negative answers',
      about: 'Solve equations where x is negative',
      idea: 'x can be below zero.',
      teaser: 'Can x be less than zero?',
      cards: [
        'During the day it got 7 degrees warmer. Now it is 3 degrees, but how warm was it in the morning?',
        'We write that as x + 7 = 3. The answer must be below zero, because 7 is more than 3.',
        'Solve it as usual: take 7 off both sides.',
        '3 − 7 means: go 7 steps down from 3. You land on −4.',
        'It was −4 degrees in the morning. Check: −4 + 7 = 3.',
        'Can the answer be below zero here?',
      ],
      choices: { 5: ['Yes, because 5 is more than 2', 'No, never'] },
      praise: {
        5: 'Exactly! Something plus 5 makes 2, so x must be below zero: x = −3.',
      },
      miss: {
        5: 'Which number plus 5 makes 2? Can it be bigger than zero?',
      },
      hints: ['Solve as usual. The answer may be below zero.', 'Use the number line: go down from the number on the right.'],
      mistakes: {
        sameOperation: 'Plus is undone by minus, even when the answer is below zero.',
        unhelpfulMove: 'Undo what sits next to x, the same way as before.',
      },
    },
    {
      title: 'Minus in front of x',
      about: 'Solve equations with a minus in front of x',
      idea: 'Divide by the number in front of x, minus sign and all.',
      teaser: 'The top floor: a minus in front of the box.',
      cards: [
        '−3x means (−3) · x. The number in front of the box is minus 3.',
        'To get x alone we divide by the number in front of x. Here it is −3, not 3.',
        'Divide both sides by −3.',
        '18 ÷ (−3): different signs give minus. x = −6!',
        'Check: (−3) · (−6) = 18. Two minuses make plus, so it fits!',
        'What do you divide by here?',
      ],
      choices: { 5: ['−2', '2', '10'] },
      praise: {
        5: 'Yes! The number in front of x is −2, so you divide by −2: x = −5.',
      },
      miss: {
        5: 'Look closely at the number in front of x. Does it have a minus sign?',
      },
      hints: ['Divide by the number in front of x, minus sign and all.', 'Different signs give minus, same signs give plus.'],
      mistakes: {
        signSlip: 'The number in front of x has a minus sign. Divide by the negative number.',
        sameOperation: 'Times is undone by divide.',
        unhelpfulMove: 'Divide both sides by the number in front of x.',
      },
    },
  ],
};
