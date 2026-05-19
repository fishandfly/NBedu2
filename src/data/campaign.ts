import type {
  CampaignDefinition,
  LevelDefinition,
  LevelId,
  QuestionOption,
  RouteLane,
  RouteNode,
  RouteRound,
  Subject
} from '../domain/campaign';

const subjects: Subject[] = ['语文', '道法', '英语', '历史'];

const levelMeta: Array<{ id: LevelId; label: string; optionCount: number }> = [
  { id: 'primary', label: '小学', optionCount: 2 },
  { id: 'junior', label: '初中', optionCount: 3 },
  { id: 'senior', label: '高中', optionCount: 4 },
  { id: 'college', label: '大学', optionCount: 4 },
  { id: 'master', label: '研究生', optionCount: 4 },
  { id: 'doctor', label: '博士', optionCount: 4 },
  { id: 'postdoc', label: '博士后', optionCount: 4 }
];

const promptBank: Record<Subject, Array<{ prompt: string; correct: string; wrong: string[]; explanation: string }>> = {
  语文: [
    {
      prompt: '老师说“亡羊补牢”最像哪种意思？',
      correct: '出了问题及时补救还不算晚',
      wrong: ['羊跑了就只能开烤肉会', '先把牢房换成豪宅'],
      explanation: '成语强调及时补救，不是自暴自弃。'
    },
    {
      prompt: '学生写作文时，老师最希望先注意什么？',
      correct: '语句通顺，中心清楚',
      wrong: ['每句都押韵像唱歌', '字越难看越有艺术感'],
      explanation: '作文首先要表达清楚，再追求花样。'
    }
  ],
  道法: [
    {
      prompt: '同学把责任推给别人时，老师通常会强调什么？',
      correct: '要诚实负责',
      wrong: ['先装没听见', '只要跑得快就不用负责'],
      explanation: '道法题核心多半落在责任、诚信与尊重。'
    },
    {
      prompt: '看到同学被取笑，比较合适的做法是什么？',
      correct: '制止起哄并安慰同学',
      wrong: ['跟着笑到拍桌', '假装在研究天花板'],
      explanation: '尊重他人、拒绝霸凌是基本原则。'
    }
  ],
  英语: [
    {
      prompt: '老师问 “How are you?”，比较正常的回答是哪一个？',
      correct: 'I am fine, thank you.',
      wrong: ['My pencil is sleeping.', 'Tomorrow is a watermelon.'],
      explanation: '基础寒暄题，先答状态再回礼。'
    },
    {
      prompt: '“book” 通常表示什么？',
      correct: '书',
      wrong: ['黑板擦', '校长室的门锁'],
      explanation: '基础词汇题，避免被搞笑选项带跑。'
    }
  ],
  历史: [
    {
      prompt: '老师讲历史时最讨厌哪种学习态度？',
      correct: '把年代顺序全背反了还很自信',
      wrong: ['认真对照时间线', '先分清人物再作答'],
      explanation: '历史题常需要先建立时间顺序。'
    },
    {
      prompt: '学习历史比较好的方法通常是什么？',
      correct: '结合时间、事件、人物去理解',
      wrong: ['只记谁发型最酷', '看标题就直接瞎猜'],
      explanation: '历史不是纯死背，理解脉络更重要。'
    }
  ],
  综合: [
    {
      prompt: '老师说“先审题再作答”，最主要是在提醒你什么？',
      correct: '别急着被搞笑选项骗走',
      wrong: ['先决定姿势帅不帅', '先猜老师今天心情'],
      explanation: '综合提醒题，重点是审题。'
    }
  ]
};

export const campaignDefinition: CampaignDefinition = {
  title: '教育委员会',
  subtitle: '掷骰走三十关，从小学一路冲到博士后',
  levels: levelMeta.map((entry, index) => createLevel(entry.id, entry.label, entry.optionCount, index))
};

function createLevel(id: LevelId, label: string, optionCount: number, levelIndex: number): LevelDefinition {
  return {
    id,
    label,
    optionCount,
    routePassRate: 0.6,
    bossPassRate: 0.65,
    route: Array.from({ length: 30 }, (_, roundIndex) =>
      createRound(id, label, levelIndex, roundIndex + 1)
    )
  };
}

function createRound(
  levelId: LevelId,
  levelLabel: string,
  levelIndex: number,
  round: number
): RouteRound {
  const [subjectUpper, subjectLower, subjectJunction] = pickRoundSubjects(levelId, levelIndex, round);
  const isJunction = round % 5 === 0 && round !== 30;
  const isBoss = round === 30;
  const upper = createNode(
    levelId,
    levelLabel,
    round,
    'upper',
    isBoss ? 'boss' : isJunction ? 'challenge' : pickNodeKind(round),
    subjectUpper
  );
  const lower =
    isJunction || isBoss
      ? undefined
      : createNode(levelId, levelLabel, round, 'lower', pickNodeKind(round + 1), subjectLower);
  const junction = isJunction
    ? createNode(levelId, levelLabel, round, 'junction', 'study', subjectJunction)
    : undefined;

  return {
    index: round,
    upper,
    lower,
    junction: isBoss ? undefined : junction
  };
}

function createNode(
  levelId: LevelId,
  levelLabel: string,
  round: number,
  lane: RouteLane,
  kind: 'challenge' | 'study' | 'boss',
  subject: Subject
): RouteNode {
  const laneLabel = lane === 'upper' ? '上路线' : lane === 'lower' ? '下路线' : '交汇站';
  const boss = kind === 'boss';
  const study = kind === 'study';

  return {
    id: `${levelId}-${lane}-${round}`,
    round,
    lane,
    kind,
    subject,
    title: boss
      ? `${levelLabel}终极Boss`
      : study
        ? `${subject}学习关`
        : `${subject}${laneLabel}第${round}关`,
    shortLabel: boss ? 'Boss' : study ? '学' : `${round}`,
    teacherIntro: boss
      ? `老师郑重宣布：“来到 ${levelLabel} 最后的 Boss 战，撑过去就能升级。”`
      : study
        ? `老师放慢语气：“这关先教你一个 ${subject} 知识点，别紧张。”`
        : `老师拍了拍你：“${subject} ${laneLabel}来了，你有机会再拿一关高分。”`,
    studentReply: boss
      ? '学生握拳说：“这次我一定不让您失望。”'
      : study
        ? '学生松口气说：“太好了，终于有一关可以边学边答。”'
        : '学生点点头，又怕自己一激动把搞笑选项当标准答案。',
    lessonTitle: study ? `${subject}一分钟小灶` : undefined,
    lessonBody: study ? createLessonBody(subject) : undefined,
    rewardLine: boss
      ? '若挑战成功，教育委员会将核发升级资格。'
      : '本关成绩会计入本路线总评。'
  };
}

function pickNodeKind(seed: number): 'challenge' | 'study' {
  return seed % 6 === 0 ? 'study' : 'challenge';
}

function pickRoundSubjects(levelId: LevelId, levelIndex: number, round: number): [Subject, Subject, Subject] {
  const shuffled = shuffleDeterministic(subjects, `${levelId}-${levelIndex}-${round}`);

  return [
    shuffled[0] ?? '综合',
    shuffled[1] ?? shuffled[0] ?? '综合',
    shuffled[2] ?? shuffled[0] ?? '综合'
  ];
}

function createLessonBody(subject: Subject) {
  switch (subject) {
    case '语文':
      return '知识点：先抓关键词和句意，再判断成语或语句最合理的解释。';
    case '道法':
      return '知识点：遇到道法题，优先选诚实、责任、尊重他人的做法。';
    case '英语':
      return '知识点：英语基础题先看常见问候和核心词义，别被离谱选项带跑。';
    case '历史':
      return '知识点：历史题常考时间顺序、人物关系与事件因果。';
    default:
      return '知识点：先稳住，再读题。';
  }
}

export function buildQuestionsForNode(node: RouteNode, optionCount: number): QuestionOption[] {
  const count = node.kind === 'study' ? 1 : node.kind === 'boss' ? 7 : 5 + (node.round % 3);
  const bank = promptBank[node.subject];

  return Array.from({ length: count }, (_, index) => {
    const base = bank[(node.round + index) % bank.length];
    const wrongPool = [
      ...base.wrong,
      '老师听完会把粉笔折断',
      '先看同桌脸色再蒙',
      '把答案写成请假条',
      '当场宣布自己选择困难'
    ];

    const wrongNeeded = Math.max(1, optionCount - 1);
    const options = [base.correct, ...wrongPool.slice(0, wrongNeeded)];
    const shuffled = shuffleDeterministic(options, `${node.id}-${index}`);
    const correctIndex = shuffled.indexOf(base.correct);

    return {
      id: `${node.id}-q${index + 1}`,
      subject: node.subject,
      prompt: base.prompt,
      options: shuffled,
      correctIndex,
      explanation: base.explanation
    };
  });
}

function shuffleDeterministic<T>(values: T[], seed: string) {
  const result = [...values];
  let hash = 0;

  for (const char of seed) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  }

  for (let index = result.length - 1; index > 0; index -= 1) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    const swapIndex = hash % (index + 1);
    const current = result[index];
    result[index] = result[swapIndex];
    result[swapIndex] = current;
  }

  return result;
}
