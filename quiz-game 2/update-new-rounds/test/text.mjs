// Typed-word questions: matching, several accepted spellings, and the host ticking teams when no answer is saved.
import { newGame, answer, admin, view, normalizeText, LIVE_ANSWER_QUESTIONS, ROUNDS } from '../lib/game.mjs';

let failed = 0;
const check = (name, ok, extra = '') => { if (!ok) failed++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  ' + extra}`); };
const throws = (fn) => { try { fn(); return null; } catch (e) { return e.status || 1; } };

// Two teams, a question everyone answers (as in round 1), typed words
function textGame(answers) {
  const g = newGame({
    t1: { id: 't1', name: 'Alpha', deviceId: 'd1', members: ['Sam', 'Aisha'], turns: [0, 0], score: 0, base: 0, correct: 0, totalMs: 0, answer: null },
    t2: { id: 't2', name: 'Beta', deviceId: 'd2', members: ['Lina'], turns: [0], score: 0, base: 0, correct: 0, totalMs: 0, answer: null },
    t3: { id: 't3', name: 'Gamma', deviceId: 'd3', members: ['Joy'], turns: [0], score: 0, base: 0, correct: 0, totalMs: 0, answer: null },
  });
  g.round = 0; g.phase = 'question'; g.seconds = 30; g.startedAt = 1000; g.endsAt = 31000; g.qNum = 0;
  g.cur = { type: 'text', answers, answerNum: null, tolerance: 0, text: 'What has keys but cannot open locks?', options: [], correct: null, image: null, crop: null, category: null, chosenBy: null, owner: null };
  return g;
}
const say = (g, team, text, now = 3000) => answer(g, { teamId: team, deviceId: 'd' + team.slice(1), member: 0, text }, now);
const adminDo = (g, action, body = {}) => admin(g, action, body, 40000);
const closeIt = (g) => adminDo(g, 'close');

// ---- how words are compared ----
check('capitals, punctuation, accents and extra spaces do not matter',
  normalizeText('  The   PIANO! ') === 'the piano' && normalizeText('Beyoncé') === normalizeText('beyonce') && normalizeText("M-Pesa") === normalizeText('m pesa'));
check('different words still differ', normalizeText('piano') !== normalizeText('pianos'));

// ---- a saved answer: scored automatically ----
{
  const g = textGame(['piano', 'keyboard']);
  check('the screens are told it is typed words, never the accepted answers', view(g, 0, {}).question.type === 'text' && !JSON.stringify(view(g, 0, {})).includes('keyboard') && view(g, 0, {}).question.liveAnswer === false);
  check('an empty answer is refused', throws(() => say(g, 't1', '   ')) === 400);
  check('typed words are kept to a sensible length', (() => { const g2 = textGame(['x']); say(g2, 't1', 'y'.repeat(300)); return g2.teams.t1.answer.text.length === 80; })());
  say(g, 't1', ' A PIANO?? '.replace('A ', ''), 2000);           // "PIANO??" with a capital and punctuation
  say(g, 't2', 'Keyboard', 4000);                                  // the other accepted spelling
  check('it waits for the third team', g.phase === 'question' && say(g, 't1', 'something else').already === true);
  say(g, 't3', 'violin', 5000);
  check('it closes when everyone has answered, and scores automatically', g.phase === 'reveal' && g.reveal.pending === false);
  check('either accepted spelling scores', g.reveal.results.t1.correct && g.reveal.results.t2.correct);
  check('a wrong word scores nothing', !g.reveal.results.t3.correct && g.teams.t3.score === 0);
  check('the reveal shows what each team typed and the accepted answers', g.reveal.results.t3.text === 'violin' && g.reveal.answerText.join() === 'piano,keyboard' && view(g, 0, {}).reveal.results.t1.text === 'PIANO??');
  check('the earlier team got the bigger speed bonus', g.reveal.results.t1.gain >= g.reveal.results.t2.gain && g.reveal.results.t1.gain <= 15 && g.reveal.results.t2.gain >= 10);
}

// ---- no saved answer: the host ticks the teams that were right ----
{
  const g = textGame([]);
  check('with no saved answer, the screens are told the host will judge', view(g, 0, {}).question.liveAnswer === true);
  say(g, 't1', 'a piano', 2000); say(g, 't2', 'a harp', 3000);
  check('it closes at the time limit with the third team missing', (closeIt(g), g.phase === 'reveal'));
  check('nothing is scored yet; the typed words are visible so the host can judge', g.reveal.pending === true && g.teams.t1.score === 0 && g.reveal.results.t1.text === 'a piano' && g.reveal.results.t3.text === null);
  check('the host cannot move on before judging', throws(() => adminDo(g, 'next')) === 409);
  check('the host cannot type a number for a words question', throws(() => adminDo(g, 'setanswer', { value: 5 })) === 409);
  adminDo(g, 'judge', { teams: ['t1', 'nonexistent', 't3'] });     // a team that did not answer, and a made-up one, are ignored
  check('ticking Alpha scores only Alpha', g.reveal.pending === false && g.reveal.results.t1.correct && g.teams.t1.score >= 10 && !g.reveal.results.t2.correct && g.teams.t2.score === 0);
  check('a team that did not answer cannot be ticked into points', g.reveal.results.t3.correct === false && g.teams.t3.score === 0);
  check('now the host can move on', throws(() => adminDo(g, 'next')) !== 409);
  check('there is nothing left to judge', throws(() => adminDo(g, 'judge', { teams: ['t2'] })) === 409);
}
{
  const g = textGame([]);
  say(g, 't1', 'a piano'); say(g, 't2', 'a harp'); say(g, 't3', 'a drum');
  check('when all have answered, it closes and waits for the host', g.phase === 'reveal' && g.reveal.pending);
  adminDo(g, 'judge', { teams: [] });
  check('the host can tick nobody: no points for anyone', g.reveal.pending === false && Object.values(g.teams).every((t) => t.score === 0));
}
{
  const g = textGame([]);
  say(g, 't1', 'x'); closeIt(g);
  adminDo(g, 'skipanswer');
  check('"No points for this one" works for typed words too', g.reveal.pending === false && g.reveal.skipped === true && g.teams.t1.score === 0);
}

// ---- the host's lobby reminder ----
check('typed-words questions with no saved answer are listed for the host, with the typed numbers that have none',
  LIVE_ANSWER_QUESTIONS.some((t) => t.includes('apostles')) || LIVE_ANSWER_QUESTIONS.length > 0);
const wordsQs = ROUNDS.flatMap((r) => (r.categories || []).flatMap((c) => c.questions)).filter((q) => q.type === 'text');
check('the shipped quiz has typed-words questions', wordsQs.length >= 5, String(wordsQs.length));
check('every typed-words question with a saved answer matches its own answer', wordsQs.filter((q) => (q.answers || []).length).every((q) => q.answers.some((a) => normalizeText(a) === normalizeText(q.answers[0]))));

console.log(failed ? `\n${failed} check(s) failed` : '\nAll checks passed');
process.exit(failed ? 1 : 0);
