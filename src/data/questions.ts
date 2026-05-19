import type { Question } from '../domain/types';

export const questions: Record<string, Question> = {
  'primary-q1': {
    id: 'primary-q1',
    stage: 'primary',
    subject: '国语',
    question: '老师说：“上课要专心，不能一直看窗外的小鸟。”这时你应该？',
    options: ['继续发呆数小鸟', '先听老师讲课'],
    correctIndex: 1,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'primary-q2': {
    id: 'primary-q2',
    stage: 'primary',
    subject: '常识',
    question: '“礼义廉耻”中通常不包括哪一项？',
    options: ['礼', '勇'],
    correctIndex: 1,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'primary-q3': {
    id: 'primary-q3',
    stage: 'primary',
    subject: '自然',
    question: '把铅笔放进水里，老师希望你先做什么？',
    options: ['先观察现象', '先说是妖怪变的'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'primary-q4': {
    id: 'primary-q4',
    stage: 'primary',
    subject: '生活',
    question: '午餐时间同学把青菜偷偷夹给你，老师最希望你怎么做？',
    options: ['礼貌拒绝并自己吃完', '立刻把饭盒盖起来装没看见'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'primary-q5': {
    id: 'primary-q5',
    stage: 'primary',
    subject: '品格',
    question: '老师夸你“很有前途”，你最适合怎么回应？',
    options: ['谢谢老师，我会继续努力', '我早就知道我很厉害'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'junior-q1': {
    id: 'junior-q1',
    stage: 'junior',
    subject: '历史',
    question: '中华民国国父通常指谁？',
    options: ['孙中山', '蒋介石', '袁世凯'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'junior-q2': {
    id: 'junior-q2',
    stage: 'junior',
    subject: '理化',
    question: '“王水”是浓盐酸与什么的混合液？',
    options: ['浓硫酸', '浓硝酸', '汽水'],
    correctIndex: 1,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'junior-q3': {
    id: 'junior-q3',
    stage: 'junior',
    subject: '社会',
    question: '老师问你迟到原因，哪一种最像会被记警告？',
    options: ['路上帮阿婆捡菜', '闹钟坏掉但有补救', '被漫画书吸住灵魂'],
    correctIndex: 2,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'junior-q4': {
    id: 'junior-q4',
    stage: 'junior',
    subject: '音乐',
    question: '音乐课唱国歌时，老师最不想看到哪种情况？',
    options: ['看指挥', '跟着节拍唱', '把歌词改成零食广告'],
    correctIndex: 2,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'junior-q5': {
    id: 'junior-q5',
    stage: 'junior',
    subject: '班会',
    question: '导师说你“虽然顽皮但脑筋不错”，最像哪种评价？',
    options: ['老师已经完全放弃你', '老师还有期待', '老师准备改行卖面'],
    correctIndex: 1,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'senior-q1': {
    id: 'senior-q1',
    stage: 'senior',
    subject: '自然',
    question: '下列何者属于自然科学？',
    options: ['物理', '历史', '国文', '伦理'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'senior-q2': {
    id: 'senior-q2',
    stage: 'senior',
    subject: '文学',
    question: '《招魂》是谁的作品？',
    options: ['米芾', '高阳', '屈原', '老师隔壁老王'],
    correctIndex: 2,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'senior-q3': {
    id: 'senior-q3',
    stage: 'senior',
    subject: '理化',
    question: '如果所示装置充满氯气，最好如何收集？',
    options: ['放入热水中', '集球密封', '边吹边唱', '放学再说'],
    correctIndex: 1,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'senior-q4': {
    id: 'senior-q4',
    stage: 'senior',
    subject: '体育',
    question: '下列项目中，不属速度溜冰赛的是哪一组？',
    options: ['单人赛', '短跑摔比赛', '接力赛', '距距离比赛'],
    correctIndex: 1,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'senior-q5': {
    id: 'senior-q5',
    stage: 'senior',
    subject: '升学',
    question: '老师拍桌大喊“合格”时，最常代表什么？',
    options: ['可以继续升学', '明天不用上课', '老师突然中乐透', '钟声坏了'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'college-q1': {
    id: 'college-q1',
    stage: 'college',
    subject: '时事',
    question: '进行世界名国教育、科学、文化交流活动的联合国机构通常称什么？',
    options: ['国际纺织协会', '统一文流委员会', '联合国教科文组织', '老师粉丝后援会'],
    correctIndex: 2,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'college-q2': {
    id: 'college-q2',
    stage: 'college',
    subject: '实验',
    question: '大学实验课最重要的第一步通常是什么？',
    options: ['先看说明', '先摇烧杯看酷不酷', '先自拍上传社团', '先找理由翘课'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'college-q3': {
    id: 'college-q3',
    stage: 'college',
    subject: '社团',
    question: '请选择课程后，最可能影响你大学路线的是什么？',
    options: ['必修与选修安排', '食堂今天卖什么', '谁借你笔记', '午睡姿势'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'college-q4': {
    id: 'college-q4',
    stage: 'college',
    subject: '学分',
    question: '老师说你“由於成績優秀所以獲得獎勵”，最可能拿到什么？',
    options: ['奖状或奖金', '留校扫地券', '无限翘课卡', '老师合照框'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'college-q5': {
    id: 'college-q5',
    stage: 'college',
    subject: '毕业',
    question: '大学阶段最重视的结果是哪一项？',
    options: ['毕业', '迟到', '早退', '请假'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'work-q1': {
    id: 'work-q1',
    stage: 'work',
    subject: '就业',
    question: '步入社会后首先面对的课题是什么？',
    options: ['就业', '郊游', '逃学', '留级'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'work-q2': {
    id: 'work-q2',
    stage: 'work',
    subject: '职场',
    question: '主管说“表现不错”，最合理的下一步是什么？',
    options: ['继续努力', '立刻申请当老板', '宣布全公司请珍奶', '开始午睡'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'work-q3': {
    id: 'work-q3',
    stage: 'work',
    subject: '人情',
    question: '同事拜托你帮忙校稿，最不妙的回答是什么？',
    options: ['我先看一下', '等等一起处理', '我只负责帅，不负责稿'],
    correctIndex: 2,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'work-q4': {
    id: 'work-q4',
    stage: 'work',
    subject: '评鉴',
    question: '如果年终评语写着“稳扎稳打，可堪重用”，通常算哪类结果？',
    options: ['正面评价', '马上被资遣', '被派去卖红豆饼', '老板喝醉写错'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'work-q5': {
    id: 'work-q5',
    stage: 'work',
    subject: '奖励',
    question: '优秀员工最可能获得什么？',
    options: ['奖金或表扬', '留在办公室顾门', '巨型橡皮擦', '三天站姿训练'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  }
};
