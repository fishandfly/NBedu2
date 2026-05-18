import type { GameDefinition } from '../domain/types';
import { questions } from './questions';

export const gameDefinition: GameDefinition = {
  initialSceneId: 'cover',
  stageOrder: ['primary', 'junior', 'senior', 'college', 'work', 'ending'],
  stages: {
    primary: { id: 'primary', label: '国小', entrySceneId: 'primary-intro' },
    junior: { id: 'junior', label: '国中', entrySceneId: 'junior-intro' },
    senior: { id: 'senior', label: '高中', entrySceneId: 'senior-choice' },
    college: { id: 'college', label: '大学', entrySceneId: 'college-intro' },
    work: { id: 'work', label: '工作', entrySceneId: 'work-intro' },
    ending: { id: 'ending', label: '结局', entrySceneId: 'ending-final' }
  },
  scenes: {
    cover: {
      id: 'cover',
      type: 'cover',
      title: '教育委员会',
      subtitle: '从国小一路念到人生总评',
      startSceneId: 'primary-intro'
    },
    'primary-intro': {
      id: 'primary-intro',
      type: 'intro',
      stage: 'primary',
      heading: '国小入学',
      body: ['你背着书包走进教室，准备第一次学力测验。'],
      ctaLabel: '开始上课',
      nextSceneId: 'primary-quiz'
    },
    'primary-quiz': {
      id: 'primary-quiz',
      type: 'quiz',
      stage: 'primary',
      heading: '国小测验',
      subheading: '二选一',
      timeLimitSeconds: 12,
      questionIds: ['primary-q1'],
      nextSceneId: 'primary-result'
    },
    'primary-result': {
      id: 'primary-result',
      type: 'result',
      stage: 'primary',
      heading: '国小成绩单',
      sourceQuizSceneId: 'primary-quiz',
      passThreshold: 1,
      passBody: ['导师评语：成绩合格，准许升上国中。'],
      failBody: ['导师评语：需要再努力，但仍进入下阶段占位流程。'],
      successNextSceneId: 'junior-intro',
      failureNextSceneId: 'junior-intro'
    },
    'junior-intro': {
      id: 'junior-intro',
      type: 'intro',
      stage: 'junior',
      heading: '国中报到',
      body: ['题型变成三选一，学习压力开始增加。'],
      ctaLabel: '进入国中',
      nextSceneId: 'junior-quiz'
    },
    'junior-quiz': {
      id: 'junior-quiz',
      type: 'quiz',
      stage: 'junior',
      heading: '国中测验',
      subheading: '三选一',
      timeLimitSeconds: 10,
      questionIds: ['junior-q1'],
      nextSceneId: 'junior-event'
    },
    'junior-event': {
      id: 'junior-event',
      type: 'event',
      stage: 'junior',
      heading: '导师通知',
      body: ['学校准备进行文理分班，请先完成成绩确认。'],
      ctaLabel: '查看成绩',
      nextSceneId: 'junior-result'
    },
    'junior-result': {
      id: 'junior-result',
      type: 'result',
      stage: 'junior',
      heading: '国中成绩单',
      sourceQuizSceneId: 'junior-quiz',
      passThreshold: 1,
      passBody: ['你取得升学资格，并进入高中分流。'],
      failBody: ['你惊险过关，仍进入高中分流占位流程。'],
      successNextSceneId: 'senior-choice',
      failureNextSceneId: 'senior-choice'
    },
    'senior-choice': {
      id: 'senior-choice',
      type: 'choice',
      stage: 'senior',
      heading: '高中分流',
      body: ['你必须决定接下来要走文组还是理组。'],
      options: [
        { id: 'arts', label: '文组', description: '偏重人文与社会科目', nextSceneId: 'senior-intro' },
        { id: 'science', label: '理组', description: '偏重数学与自然科目', nextSceneId: 'senior-intro' }
      ]
    },
    'senior-intro': {
      id: 'senior-intro',
      type: 'intro',
      stage: 'senior',
      heading: '高中开学',
      body: ['你的学业进入关键阶段，题型升级到四选一。'],
      ctaLabel: '参加高中测验',
      nextSceneId: 'senior-quiz'
    },
    'senior-quiz': {
      id: 'senior-quiz',
      type: 'quiz',
      stage: 'senior',
      heading: '高中测验',
      subheading: '四选一',
      timeLimitSeconds: 8,
      questionIds: ['senior-q1'],
      nextSceneId: 'senior-result'
    },
    'senior-result': {
      id: 'senior-result',
      type: 'result',
      stage: 'senior',
      heading: '高中成绩单',
      sourceQuizSceneId: 'senior-quiz',
      passThreshold: 1,
      passBody: ['你的成绩足以报考大学。'],
      failBody: ['你低空过关，仍进入大学占位流程。'],
      successNextSceneId: 'college-intro',
      failureNextSceneId: 'college-intro'
    },
    'college-intro': {
      id: 'college-intro',
      type: 'intro',
      stage: 'college',
      heading: '大学报到',
      body: ['校园生活开始，毕业与就业的压力接踵而来。'],
      ctaLabel: '参加大学考核',
      nextSceneId: 'college-quiz'
    },
    'college-quiz': {
      id: 'college-quiz',
      type: 'quiz',
      stage: 'college',
      heading: '大学考核',
      subheading: '四选一',
      timeLimitSeconds: 8,
      questionIds: ['college-q1'],
      nextSceneId: 'college-result'
    },
    'college-result': {
      id: 'college-result',
      type: 'result',
      stage: 'college',
      heading: '大学毕业审查',
      sourceQuizSceneId: 'college-quiz',
      passThreshold: 1,
      passBody: ['你顺利毕业，准备进入社会。'],
      failBody: ['你延毕后仍进入工作占位流程。'],
      successNextSceneId: 'work-intro',
      failureNextSceneId: 'work-intro'
    },
    'work-intro': {
      id: 'work-intro',
      type: 'intro',
      stage: 'work',
      heading: '社会新鲜人',
      body: ['毕业之后，人生的考题变成工作与去向。'],
      ctaLabel: '面对现实',
      nextSceneId: 'work-quiz'
    },
    'work-quiz': {
      id: 'work-quiz',
      type: 'quiz',
      stage: 'work',
      heading: '就业考验',
      subheading: '四选一',
      timeLimitSeconds: 8,
      questionIds: ['work-q1'],
      nextSceneId: 'work-result'
    },
    'work-result': {
      id: 'work-result',
      type: 'result',
      stage: 'work',
      heading: '社会评价',
      sourceQuizSceneId: 'work-quiz',
      passThreshold: 1,
      passBody: ['你暂时站稳脚步，进入人生总评。'],
      failBody: ['你跌跌撞撞，仍被送入人生总评。'],
      successNextSceneId: 'ending-final',
      failureNextSceneId: 'ending-final'
    },
    'ending-final': {
      id: 'ending-final',
      type: 'ending',
      stage: 'ending',
      heading: '人生总评',
      body: ['这一生由答题、升学、就业与评语组成，首版先保证你能完整走完。'],
      ctaLabel: '回到封面'
    }
  },
  questions
};
