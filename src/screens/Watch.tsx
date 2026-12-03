import type { Floor } from '../content/types';
import type { Problem } from '../engine/generators';
import { useStrings } from '../i18n';
import { Lesson } from './Lesson';
import { NavRow, ProblemPrompt, StepView } from './parts';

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

  return (
    <section className="stage">
      <ProblemPrompt floor={floor} problem={worked} revealed={step >= worked.steps.length} />
      {step === 0 && question && <p className="question">{question}</p>}
      <div className="stepArea" key={step}>
        {current ? <StepView step={current} box={worked.box} /> : <p className="stepText">{t.ui.watchStart}</p>}
      </div>
      <NavRow canGoBack={step > 0} onPrev={onPrev} onNext={onNext} nextLabel={t.ui.next} />
    </section>
  );
}
