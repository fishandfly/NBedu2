import { expect, test } from 'vitest';
import type { Subject } from '../domain/campaign';
import {
  RESULT_DIALOGUE_SUBJECTS,
  RESULT_OUTCOMES,
  buildResultBarrageLines,
  pickTeacherEncouragement,
  studentBarragePool,
  teacherCommentPool
} from './resultDialogues';

test('builds a teacher comment pool with 200 subject and outcome specific lines', () => {
  expect(teacherCommentPool).toHaveLength(200);

  for (const subject of RESULT_DIALOGUE_SUBJECTS) {
    for (const outcome of RESULT_OUTCOMES) {
      const lines = teacherCommentPool.filter((entry) => entry.subject === subject && entry.outcome === outcome);
      expect(lines).toHaveLength(8);
    }
  }
});

test('builds a student barrage pool with 2000 subject and outcome specific lines', () => {
  expect(studentBarragePool).toHaveLength(2000);

  for (const subject of RESULT_DIALOGUE_SUBJECTS) {
    for (const outcome of RESULT_OUTCOMES) {
      const lines = studentBarragePool.filter((entry) => entry.subject === subject && entry.outcome === outcome);
      expect(lines).toHaveLength(80);
    }
  }
});

test('selects deterministic comments and barrage lines for each subject', () => {
  const subjects: Subject[] = ['语文', '道法', '英语', '历史', '综合'];

  for (const subject of subjects) {
    const teacher = pickTeacherEncouragement({
      subject,
      grade: 'B',
      passed: true,
      excellent: false,
      kind: 'challenge',
      seed: `${subject}-teacher`
    });
    expect(teacher.length).toBeGreaterThan(12);

    const barrage = buildResultBarrageLines({
      subject,
      grade: 'C',
      passed: false,
      excellent: false,
      seed: `${subject}-barrage`
    });

    expect(barrage).toHaveLength(10);
    expect(new Set(barrage.map((entry) => entry.text)).size).toBe(10);
  }
});
