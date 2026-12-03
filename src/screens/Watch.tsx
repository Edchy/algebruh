import type { Floor } from '../content/types';
import type { Problem } from '../engine/generators';
import { useStrings } from '../i18n';
import { Lesson } from './Lesson';
import { NavRow, ProblemPrompt, StepView } from './parts';
import { VisualView } from '../components/Visuals';
import type { Visual } from '../content/types';
import type { Equation } from '../engine/expr';

type Props = { floor: Floor; worked: Problem; step: number; onNext: () => void; onPrev: () => void };

/** A worked example, one step at a time. Step 0 shows only the problem. */
export function Watch({ floor, worked, step, onNext, onPrev }: Props) {
  const t = useStrings();
  const ft = t.floors[floor.id];

  // Some floors explain with picture cards instead of symbols.
  if (floor.watch && ft.watchCards) {
    return (
      <Lesson
        key={step}
        card={floor.watch[step]}
        text={ft.watchCards[step]}
        canGoBack={step > 0}
        onNext={onNext}
        onPrev={onPrev}
      />
    );
  }

  const current = step > 0 ? worked.steps[step - 1] : null;
  const question = worked.story ? t.storyQuestions[worked.story.key] : floor.mode !== 'solve' && !worked.choices ? ft.question : null;

  const picture = pictureAt(worked, step);

  return (
    <section className="stage">
      <ProblemPrompt floor={floor} problem={worked} revealed={step >= worked.steps.length} scaleEq={equationAt(worked, step)} jump={step >= 2} />
      {picture && (
        <div className="watchPicture" key={`p${step}`}>
          <VisualView v={picture} />
        </div>
      )}
      {step === 0 && question && <p className="question">{question}</p>}
      <div className="stepArea" key={step}>
        {current ? <StepView step={current} box={worked.box} /> : <p className="stepText">{t.ui.watchStart}</p>}
      </div>
      <NavRow canGoBack={step > 0} onPrev={onPrev} onNext={onNext} nextLabel={t.ui.next} />
    </section>
  );
}

/** What the scale holds after `step` steps of the worked example. */
function equationAt(p: Problem, step: number): Equation | undefined {
  let q: Equation | undefined;
  for (const s of p.steps.slice(0, step)) {
    if (s.kind === 'move') q = s.result;
    else if (s.kind === 'think' && s.equation) q = s.equation;
  }
  return q;
}

/** Boxes, marbles and bags for the "write it shorter" examples. */
function pictureAt(p: Problem, step: number): Visual | null {
  const first = p.steps[0], second = p.steps[1];
  if (first?.kind !== 'think' || second?.kind !== 'think') return null;
  const n = (v: unknown) => Number(String(v).replace('−', '-'));
  if (p.kind === 'collect' && first.key === 'collectBoxes') {
    const a = n(first.params?.a), b = n(first.params?.b), c = n(second.params?.c);
    if (a + b > 8 || c > 10) return null;
    return step === 0
      ? { kind: 'cardRow', parts: [{ boxes: a }, '+', { boxes: b }, '+', { marbles: c }] }
      : { kind: 'cardRow', parts: [{ boxes: a + b, tone: step === 1 ? 'new' : undefined }, '+', { marbles: c }] };
  }
  if (p.kind === 'expand') {
    const a = n(first.params?.a), b = n(second.params?.b);
    if (b < 1 || b > 4 || a > 4) return null;
    return step < 2
      ? { kind: 'cardRow', parts: [{ bags: a, marbles: b }] }
      : { kind: 'cardRow', parts: [{ boxes: a, tone: 'new' }, '+', { marbles: a * b, tone: 'new' }] };
  }
  return null;
}
