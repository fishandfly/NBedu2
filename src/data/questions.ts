import type { Question } from '../domain/types';

export const questions: Record<string, Question> = {
  'primary-q1': {
    id: 'primary-q1',
    stage: 'primary',
    question: '“礼义廉耻”中通常不包括哪一项？',
    options: ['礼', '勇'],
    correctIndex: 1,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'junior-q1': {
    id: 'junior-q1',
    stage: 'junior',
    question: '中华民国国父通常指谁？',
    options: ['孙中山', '蒋介石', '袁世凯'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'senior-q1': {
    id: 'senior-q1',
    stage: 'senior',
    question: '下列何者属于自然科学？',
    options: ['物理', '历史', '国文', '伦理'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'college-q1': {
    id: 'college-q1',
    stage: 'college',
    question: '大学阶段最重视的结果是哪一项？',
    options: ['毕业', '迟到', '早退', '请假'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'work-q1': {
    id: 'work-q1',
    stage: 'work',
    question: '步入社会后首先面对的课题是什么？',
    options: ['就业', '郊游', '逃学', '留级'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  }
};
