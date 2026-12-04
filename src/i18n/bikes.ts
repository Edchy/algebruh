/** Texts for the extra module "The bikes": a wheel riddle, from counting wheels up to an equation. */

export type BikesCard = { text: string; praise?: string; miss?: string };

export type BikesText = {
  /** The link on the map. */
  link: string;
  title: string;
  /** Step names, shown small above the picture. */
  chapters: string[];
  chapterOf: string;
  /** Labels on the cover over the bike rack. */
  tarp: string;
  wheels: string;
  more: string;
  toMap: string;
  cards: Record<string, BikesCard>;
};

export const bikesSv: BikesText = {
  link: 'Gåtan: Cyklarna',
  title: 'Cyklarna',
  chapters: ['Räkna hjul', 'Under skynket', 'Kalla det x', 'Hjulen med x', 'Lös ekvationen'],
  chapterOf: 'Steg {n} av {total}: {title}',
  tarp: '{n} cyklar',
  wheels: '{w} hjul',
  more: 'Fler tal',
  toMap: 'Till tornet',
  cards: {
    a1: { text: 'En vanlig cykel har 2 hjul.' },
    a2: { text: 'En trehjuling har 3 hjul. Det är 1 hjul mer än en vanlig cykel.' },
    a3: {
      text: 'Här står 3 vanliga cyklar. Hur många hjul är det tillsammans?',
      praise: 'Ja! 3 cyklar med 2 hjul var: 3 · 2 = 6 hjul.',
      miss: 'Räkna hjulen i bilden. Varje cykel har 2.',
    },
    a4: {
      text: 'Här står 2 trehjulingar. Hur många hjul är det tillsammans?',
      praise: 'Ja! 2 trehjulingar med 3 hjul var: 2 · 3 = 6 hjul.',
      miss: 'Räkna hjulen i bilden. Varje trehjuling har 3.',
    },
    a5: {
      text: 'Nu står 3 vanliga cyklar och 2 trehjulingar här. Hur många hjul är det tillsammans?',
      praise: 'Ja! Cyklarna har 6 hjul och trehjulingarna har 6 hjul. 6 + 6 = 12.',
      miss: 'Räkna cyklarnas hjul först, sedan trehjulingarnas. Lägg ihop dem.',
    },
    b1: { text: 'Nu ligger ett skynke över cykelstället. Du vet bara att det är 5 cyklar och 12 hjul, och att några är trehjulingar.' },
    b2: {
      text: 'Tänk om alla 5 var vanliga cyklar med 2 hjul. Hur många hjul vore det då?',
      praise: 'Ja! 5 · 2 = 10 hjul.',
      miss: 'Räkna hjulen i bilden: 5 cyklar med 2 hjul var.',
    },
    b3: {
      text: 'Men under skynket finns 12 hjul, inte 10. Hur många hjul fler är det?',
      praise: 'Ja! 12 − 10 = 2 extra hjul.',
      miss: 'Ta 12 hjul minus de 10 du räknade nyss.',
    },
    b4: { text: 'Varje trehjuling har 1 extra hjul. 2 extra hjul betyder att 2 av cyklarna är trehjulingar.' },
    b5: {
      text: 'Det är 5 cyklar och 2 av dem är trehjulingar. Hur många är vanliga cyklar?',
      praise: 'Ja! 5 − 2 = 3 vanliga cyklar.',
      miss: 'Ta bort de 2 trehjulingarna från alla 5.',
    },
    b6: { text: 'Kolla: 3 cyklar har 6 hjul och 2 trehjulingar har 6 hjul. 6 + 6 = 12, det stämmer!' },
    p1: {
      text: 'Ett nytt skynke: {n} cyklar och {w} hjul. Hur många är trehjulingar?',
      praise: 'Ja! {base} hjul om alla har 2. {w} − {base} = {t} extra hjul, så {t} trehjulingar.',
      miss: 'Om alla {n} hade 2 hjul vore det {base} hjul. Hur många extra hjul finns det?',
    },
    c1: { text: 'Nu gör vi samma sak med algebra. Vi vet inte hur många trehjulingar det är, så vi kallar det talet x.' },
    c2: {
      text: 'Det är 5 cyklar. Om 1 är en trehjuling, hur många är vanliga cyklar?',
      praise: 'Ja! 5 − 1 = 4 vanliga cyklar.',
      miss: 'Ta bort trehjulingen från alla 5.',
    },
    c3: {
      text: 'Om 2 är trehjulingar, hur många är vanliga cyklar?',
      praise: 'Ja! 5 − 2 = 3 vanliga cyklar.',
      miss: 'Ta bort de 2 trehjulingarna från alla 5.',
    },
    c4: {
      text: 'Nu är x av de 5 trehjulingar. Skriv med x hur många som är vanliga cyklar.',
      praise: 'Ja! Du tar bort x trehjulingar från alla 5: 5 − x.',
      miss: 'Med 1 trehjuling blev det 5 − 1, med 2 blev det 5 − 2. Vad blir det med x?',
    },
    p2: {
      text: 'Under skynket står {n} cyklar, och x av dem är trehjulingar. Skriv med x hur många som är vanliga cyklar.',
      praise: 'Ja! Alla {n} minus x trehjulingar: {n} − x.',
      miss: 'Ta bort x trehjulingar från alla {n}.',
    },
    d1: {
      text: 'Varje trehjuling har 3 hjul. Skriv med x hur många hjul x trehjulingar har.',
      praise: 'Ja! x trehjulingar med 3 hjul var: 3x.',
      miss: '2 trehjulingar har 3 · 2 hjul. Med x trehjulingar blir det 3 · x, som vi skriver kortare.',
    },
    d2: { text: 'De vanliga cyklarna är 5 − x stycken och har 2 hjul var. Deras hjul skriver vi 2(5 − x).' },
    d3: { text: 'Trehjulingarnas hjul plus cyklarnas hjul är 12. Nu är hela gåtan en ekvation!' },
    e1: { text: 'Töm påsen: 2 · 5 = 10 och 2 · x = 2x. Minustecknet följer med, så det blir 10 − 2x.' },
    e2: {
      text: 'Samla lådorna: 3x − 2x. Vad blir det?',
      praise: 'Ja! 3 lådor minus 2 lådor är 1 låda: x.',
      miss: 'Du har 3 lådor och tar bort 2. Hur många lådor är kvar?',
    },
    e3: { text: 'Nu står det x + 10 = 12. Det är samma tanke som förut: 10 hjul om alla har 2, plus x extra.' },
    e4: {
      text: 'Ta bort 10 från båda sidor. Vad är x?',
      praise: 'Ja! 12 − 10 = 2, så x = 2.',
      miss: 'Räkna 12 − 10.',
    },
    e5: { text: 'x = 2 betyder 2 trehjulingar, och 5 − 2 = 3 vanliga cyklar. Samma svar som när du räknade extra hjul!' },
    p3a: {
      text: '{n} cyklar och {w} hjul, och x är trehjulingar. Töm påsen och samla lådorna: vad blir vänster sida?',
      praise: 'Ja! 2 · {n} = {base}, och 3x − 2x = x. Vänster sida blir x + {base}.',
      miss: 'Töm påsen först: 2 · {n} och 2 · x. Samla sedan lådorna: 3x − 2x.',
    },
    p3b: {
      text: 'Nu står det x + {base} = {w}. Vad är x?',
      praise: 'Ja! {w} − {base} = {t}, så x = {t}.',
      miss: 'Ta bort {base} från båda sidor.',
    },
    p3c: {
      text: 'x = {t}, så {t} är trehjulingar. Hur många av de {n} är vanliga cyklar?',
      praise: 'Ja! {n} − {t} = {two}. Kolla: {two} · 2 + {t} · 3 = {w} hjul.',
      miss: 'Ta bort {t} trehjulingar från alla {n}.',
    },
    end: { text: 'Du kan lösa cykelgåtan med algebra! Vill du ha fler tal?' },
  },
};

export const bikesEn: BikesText = {
  link: 'Riddle: The bikes',
  title: 'The bikes',
  chapters: ['Count wheels', 'Under the cover', 'Call it x', 'The wheels with x', 'Solve the equation'],
  chapterOf: 'Step {n} of {total}: {title}',
  tarp: '{n} bikes',
  wheels: '{w} wheels',
  more: 'More problems',
  toMap: 'To the tower',
  cards: {
    a1: { text: 'A bicycle has 2 wheels.' },
    a2: { text: 'A tricycle has 3 wheels. That is 1 wheel more than a bicycle.' },
    a3: {
      text: 'Here are 3 bicycles. How many wheels is that together?',
      praise: 'Yes! 3 bicycles with 2 wheels each: 3 · 2 = 6 wheels.',
      miss: 'Count the wheels in the picture. Each bicycle has 2.',
    },
    a4: {
      text: 'Here are 2 tricycles. How many wheels is that together?',
      praise: 'Yes! 2 tricycles with 3 wheels each: 2 · 3 = 6 wheels.',
      miss: 'Count the wheels in the picture. Each tricycle has 3.',
    },
    a5: {
      text: 'Now 3 bicycles and 2 tricycles stand here. How many wheels is that together?',
      praise: 'Yes! The bicycles have 6 wheels and the tricycles have 6 wheels. 6 + 6 = 12.',
      miss: 'Count the wheels of the bicycles first, then the tricycles. Add them up.',
    },
    b1: { text: 'Now a cover lies over the bike rack. You only know there are 5 bikes and 12 wheels, and that some are tricycles.' },
    b2: {
      text: 'Imagine all 5 were bicycles with 2 wheels. How many wheels would that be?',
      praise: 'Yes! 5 · 2 = 10 wheels.',
      miss: 'Count the wheels in the picture: 5 bicycles with 2 wheels each.',
    },
    b3: {
      text: 'But under the cover there are 12 wheels, not 10. How many more wheels is that?',
      praise: 'Yes! 12 − 10 = 2 extra wheels.',
      miss: 'Take 12 wheels minus the 10 you counted a moment ago.',
    },
    b4: { text: 'Each tricycle has 1 extra wheel. 2 extra wheels means 2 of the bikes are tricycles.' },
    b5: {
      text: 'There are 5 bikes and 2 of them are tricycles. How many are bicycles?',
      praise: 'Yes! 5 − 2 = 3 bicycles.',
      miss: 'Take the 2 tricycles away from all 5.',
    },
    b6: { text: 'Check: 3 bicycles have 6 wheels and 2 tricycles have 6 wheels. 6 + 6 = 12, it fits!' },
    p1: {
      text: 'A new cover: {n} bikes and {w} wheels. How many are tricycles?',
      praise: 'Yes! {base} wheels if all have 2. {w} − {base} = {t} extra wheels, so {t} tricycles.',
      miss: 'If all {n} had 2 wheels, that would be {base} wheels. How many extra wheels are there?',
    },
    c1: { text: 'Now we do the same thing with algebra. We do not know how many tricycles there are, so we call that number x.' },
    c2: {
      text: 'There are 5 bikes. If 1 is a tricycle, how many are bicycles?',
      praise: 'Yes! 5 − 1 = 4 bicycles.',
      miss: 'Take the tricycle away from all 5.',
    },
    c3: {
      text: 'If 2 are tricycles, how many are bicycles?',
      praise: 'Yes! 5 − 2 = 3 bicycles.',
      miss: 'Take the 2 tricycles away from all 5.',
    },
    c4: {
      text: 'Now x of the 5 are tricycles. Write with x how many are bicycles.',
      praise: 'Yes! You take x tricycles away from all 5: 5 − x.',
      miss: 'With 1 tricycle it was 5 − 1, with 2 it was 5 − 2. What is it with x?',
    },
    p2: {
      text: 'Under the cover stand {n} bikes, and x of them are tricycles. Write with x how many are bicycles.',
      praise: 'Yes! All {n} minus x tricycles: {n} − x.',
      miss: 'Take x tricycles away from all {n}.',
    },
    d1: {
      text: 'Each tricycle has 3 wheels. Write with x how many wheels x tricycles have.',
      praise: 'Yes! x tricycles with 3 wheels each: 3x.',
      miss: '2 tricycles have 3 · 2 wheels. With x tricycles it is 3 · x, which we write shorter.',
    },
    d2: { text: 'There are 5 − x bicycles, with 2 wheels each. We write their wheels as 2(5 − x).' },
    d3: { text: 'The wheels of the tricycles plus the wheels of the bicycles make 12. Now the whole riddle is an equation!' },
    e1: { text: 'Empty the bag: 2 · 5 = 10 and 2 · x = 2x. The minus sign comes along, so it becomes 10 − 2x.' },
    e2: {
      text: 'Collect the boxes: 3x − 2x. What does that make?',
      praise: 'Yes! 3 boxes minus 2 boxes is 1 box: x.',
      miss: 'You have 3 boxes and take away 2. How many boxes are left?',
    },
    e3: { text: 'Now it says x + 10 = 12. It is the same idea as before: 10 wheels if all have 2, plus x extra.' },
    e4: {
      text: 'Take 10 away from both sides. What is x?',
      praise: 'Yes! 12 − 10 = 2, so x = 2.',
      miss: 'Work out 12 − 10.',
    },
    e5: { text: 'x = 2 means 2 tricycles, and 5 − 2 = 3 bicycles. The same answer as when you counted extra wheels!' },
    p3a: {
      text: '{n} bikes and {w} wheels, and x are tricycles. Empty the bag and collect the boxes: what is the left side?',
      praise: 'Yes! 2 · {n} = {base}, and 3x − 2x = x. The left side becomes x + {base}.',
      miss: 'Empty the bag first: 2 · {n} and 2 · x. Then collect the boxes: 3x − 2x.',
    },
    p3b: {
      text: 'Now it says x + {base} = {w}. What is x?',
      praise: 'Yes! {w} − {base} = {t}, so x = {t}.',
      miss: 'Take {base} away from both sides.',
    },
    p3c: {
      text: 'x = {t}, so {t} are tricycles. How many of the {n} are bicycles?',
      praise: 'Yes! {n} − {t} = {two}. Check: {two} · 2 + {t} · 3 = {w} wheels.',
      miss: 'Take {t} tricycles away from all {n}.',
    },
    end: { text: 'You can solve the bike riddle with algebra! Do you want more problems?' },
  },
};
