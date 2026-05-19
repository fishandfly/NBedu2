import type { GameDefinition } from '../domain/types';
import { questions } from './questions';

export const gameDefinition: GameDefinition = {
  initialSceneId: 'cover',
  stageOrder: ['primary', 'junior', 'senior', 'college', 'work', 'ending'],
  stages: {
    primary: { id: 'primary', label: '国小', entrySceneId: 'primary-map' },
    junior: { id: 'junior', label: '国中', entrySceneId: 'junior-map' },
    senior: { id: 'senior', label: '高中', entrySceneId: 'senior-map' },
    college: { id: 'college', label: '大学', entrySceneId: 'college-map' },
    work: { id: 'work', label: '工作', entrySceneId: 'work-map' },
    ending: { id: 'ending', label: '结局', entrySceneId: 'ending-final' }
  },
  scenes: {
    cover: {
      id: 'cover',
      type: 'cover',
      title: '教育委员会',
      subtitle: '从国小一路念到人生总评',
      startSceneId: 'primary-map'
    },
    'primary-map': {
      id: 'primary-map',
      type: 'choice',
      stage: 'primary',
      heading: '国小关卡',
      body: ['选择路线后，会先遇到不同的老师和学生对话，再进入正式测验。'],
      layout: 'board',
      boardTitle: '升学关卡',
      featuredOptionId: 'primary-start',
      options: [
        {
          id: 'primary-letter',
          label: '国小',
          description: '入学通知',
          icon: 'letter',
          nextSceneId: 'primary-route-letter'
        },
        {
          id: 'primary-book',
          label: '课本',
          description: '基础课程',
          icon: 'book',
          nextSceneId: 'primary-route-book'
        },
        {
          id: 'primary-heart',
          label: '生活',
          description: '校园日常',
          icon: 'heart',
          nextSceneId: 'primary-route-heart'
        },
        {
          id: 'primary-start',
          label: '冲升学',
          description: '进入国小主线',
          icon: 'upgrade',
          nextSceneId: 'primary-intro'
        },
        {
          id: 'primary-exam',
          label: '测验',
          description: '准备问答',
          icon: 'exam',
          nextSceneId: 'primary-route-exam'
        }
      ]
    },
    'primary-route-letter': {
      id: 'primary-route-letter',
      type: 'event',
      stage: 'primary',
      heading: '报到路线',
      body: ['老师笑着递通知单：“你一看就是肯念书的小朋友。”', '你点点头，学生代表还帮你扶好快滑落的书包。'],
      ctaLabel: '进入教室',
      nextSceneId: 'primary-intro'
    },
    'primary-route-book': {
      id: 'primary-route-book',
      type: 'event',
      stage: 'primary',
      heading: '课本路线',
      body: ['老师翻开课本：“别怕，今天先从会做的开始，老师罩你。”', '你旁边的同学悄悄说，只要别把自然课答成抓鬼课就好。'],
      ctaLabel: '准备上课',
      nextSceneId: 'primary-intro'
    },
    'primary-route-heart': {
      id: 'primary-route-heart',
      type: 'event',
      stage: 'primary',
      heading: '生活路线',
      body: ['班导师先夸你有礼貌：“会说谢谢的小孩，成绩通常也不会太差。”', '你一边傻笑一边决定今天不要再把橡皮擦咬成月亮。'],
      ctaLabel: '回到主线',
      nextSceneId: 'primary-intro'
    },
    'primary-route-exam': {
      id: 'primary-route-exam',
      type: 'event',
      stage: 'primary',
      heading: '测验路线',
      body: ['老师压低声音：“等一下看清楚再答，你很有机会拿满堂彩。”', '你认真点头，决定先把想偷睡的灵魂叫回来。'],
      ctaLabel: '开始测验',
      nextSceneId: 'primary-intro'
    },
    'primary-intro': {
      id: 'primary-intro',
      type: 'intro',
      stage: 'primary',
      heading: '国小入学',
      body: [
        '老师拍着你的肩膀说：“今天好好表现，我看好你。”',
        '你背着书包走进教室，准备第一次学力测验。'
      ],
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
      questionIds: ['primary-q1', 'primary-q2', 'primary-q3', 'primary-q4', 'primary-q5'],
      nextSceneId: 'primary-event'
    },
    'primary-event': {
      id: 'primary-event',
      type: 'event',
      stage: 'primary',
      heading: '升入高中中',
      body: [
        '老师笑着点头：“不错不错，继续保持，别让隔壁班抢先。”',
        '全班替你鼓掌，黑板上写着大大的“合格”。'
      ],
      ctaLabel: '查看通知',
      nextSceneId: 'primary-result'
    },
    'primary-result': {
      id: 'primary-result',
      type: 'result',
      stage: 'primary',
      heading: '国小成绩单',
      sourceQuizSceneId: 'primary-quiz',
      passThreshold: 3,
      excellentThreshold: 5,
      subjects: ['国语', '常识', '自然', '生活', '品格'],
      passBody: ['导师评语：非常出色，凭你的水平，连著名大学也绰绰有余。'],
      failBody: ['导师评语：虽然还有点迷糊，但老师认为你还是有进步。'],
      successNextSceneId: 'junior-map',
      excellentNextSceneId: 'primary-award',
      failureNextSceneId: 'junior-map'
    },
    'primary-award': {
      id: 'primary-award',
      type: 'event',
      stage: 'primary',
      heading: '优等生 5000',
      body: [
        '老师举起奖状大声宣布：“由於成绩优异，所以获得奖励。”',
        '你抱着奖金和奖状，开心得连书包都快飞起来。'
      ],
      ctaLabel: '升入国中',
      nextSceneId: 'junior-map'
    },
    'junior-map': {
      id: 'junior-map',
      type: 'choice',
      stage: 'junior',
      heading: '国中关卡',
      body: ['国中路线可以先选社团、理化或考试方向，不同方向会先触发不同师生对话。'],
      layout: 'board',
      boardTitle: '国中路线',
      featuredOptionId: 'junior-start',
      options: [
        {
          id: 'junior-letter',
          label: '国中',
          description: '报到通知',
          icon: 'letter',
          nextSceneId: 'junior-route-letter'
        },
        {
          id: 'junior-note',
          label: '音乐',
          description: '社团与课程',
          icon: 'note',
          nextSceneId: 'junior-route-note'
        },
        {
          id: 'junior-flask',
          label: '理化',
          description: '实验与功课',
          icon: 'flask',
          nextSceneId: 'junior-route-flask'
        },
        {
          id: 'junior-start',
          label: '冲升学',
          description: '进入国中主线',
          icon: 'upgrade',
          nextSceneId: 'junior-intro'
        },
        {
          id: 'junior-exam',
          label: '测验',
          description: '准备三选一',
          icon: 'exam',
          nextSceneId: 'junior-route-exam'
        }
      ]
    },
    'junior-route-letter': {
      id: 'junior-route-letter',
      type: 'event',
      stage: 'junior',
      heading: '国中报到线',
      body: ['训导老师看着你说：“别紧张，你这张脸看起来还算会读书。”', '旁边的同学忍不住笑，说这已经是今天最温柔的欢迎词了。'],
      ctaLabel: '去报到',
      nextSceneId: 'junior-intro'
    },
    'junior-route-note': {
      id: 'junior-route-note',
      type: 'event',
      stage: 'junior',
      heading: '音乐路线',
      body: ['音乐老师夸你节奏感不错：“等一下答题也照这个节奏走。”', '你差点把“节奏感”听成“借走感”，连自己都想笑。'],
      ctaLabel: '进入国中',
      nextSceneId: 'junior-intro'
    },
    'junior-route-flask': {
      id: 'junior-route-flask',
      type: 'event',
      stage: 'junior',
      heading: '理化路线',
      body: ['理化老师提醒你别把实验题答成都市传说，但还是先夸你脑筋活。','你立刻发誓今天不会再把烧杯叫成大号奶茶杯。'],
      ctaLabel: '进入国中',
      nextSceneId: 'junior-intro'
    },
    'junior-route-exam': {
      id: 'junior-route-exam',
      type: 'event',
      stage: 'junior',
      heading: '测验路线',
      body: ['导师先拍肩鼓励：“三选一而已，你没问题。”', '你决定今天至少不要选到会让全班笑出声的那个答案。'],
      ctaLabel: '开始测验',
      nextSceneId: 'junior-intro'
    },
    'junior-intro': {
      id: 'junior-intro',
      type: 'intro',
      stage: 'junior',
      heading: '国中报到',
      body: [
        '老师推推眼镜说：“国中了，题目会更刁钻，不过我相信你撑得住。”',
        '题型变成三选一，学习压力开始增加。'
      ],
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
      questionIds: ['junior-q1', 'junior-q2', 'junior-q3', 'junior-q4', 'junior-q5'],
      nextSceneId: 'junior-event'
    },
    'junior-event': {
      id: 'junior-event',
      type: 'event',
      stage: 'junior',
      heading: '9道题合格',
      body: [
        '老师猛拍讲桌：“太好了，合格了。”',
        '你在掌声中把试卷抱在怀里，觉得自己离升学又近了一步。'
      ],
      ctaLabel: '查看成绩',
      nextSceneId: 'junior-result'
    },
    'junior-result': {
      id: 'junior-result',
      type: 'result',
      stage: 'junior',
      heading: '国中成绩单',
      sourceQuizSceneId: 'junior-quiz',
      passThreshold: 3,
      excellentThreshold: 5,
      subjects: ['历史', '理化', '社会', '音乐', '班会'],
      passBody: ['导师评语：无可非议，继续努力，前途看好。'],
      failBody: ['导师评语：虽然大意失手，但老师还不打算放弃你。'],
      successNextSceneId: 'senior-map',
      excellentNextSceneId: 'junior-award',
      failureNextSceneId: 'senior-map'
    },
    'junior-award': {
      id: 'junior-award',
      type: 'event',
      stage: 'junior',
      heading: '奖状 1800 pts',
      body: [
        '老师亲手把奖状交给你：“由於成績優秀，所以獲得獎勵。”',
        '你决定把奖状贴在最显眼的位置，让全家都知道你没白读。'
      ],
      ctaLabel: '升入高中',
      nextSceneId: 'senior-map'
    },
    'senior-map': {
      id: 'senior-map',
      type: 'choice',
      stage: 'senior',
      heading: '高中关卡',
      body: ['高中先踩路线点，再决定喜好方向。不同路线会先给你不同的过场和老师评语。'],
      layout: 'board',
      boardTitle: '冲升学',
      featuredOptionId: 'senior-start',
      options: [
        {
          id: 'senior-arts-card',
          label: '文组',
          description: '语文与社会',
          icon: 'arts',
          nextSceneId: 'senior-route-arts'
        },
        {
          id: 'senior-science-card',
          label: '理组',
          description: '自然与实验',
          icon: 'science',
          nextSceneId: 'senior-route-science'
        },
        {
          id: 'senior-book',
          label: '课业',
          description: '校园课程',
          icon: 'book',
          nextSceneId: 'senior-route-book'
        },
        {
          id: 'senior-start',
          label: '冲升学',
          description: '进入高中主线',
          icon: 'upgrade',
          nextSceneId: 'senior-choice'
        },
        {
          id: 'senior-exam',
          label: '测验',
          description: '准备四选一',
          icon: 'exam',
          nextSceneId: 'senior-route-exam'
        }
      ]
    },
    'senior-route-arts': {
      id: 'senior-route-arts',
      type: 'event',
      stage: 'senior',
      heading: '文组路线',
      body: ['国文老师翻着你的作文说：“写得有点浮夸，但我喜欢你的胆子。”', '你决定等一下答题时，先忍住把正确答案写成诗的冲动。'],
      ctaLabel: '选组去',
      nextSceneId: 'senior-choice'
    },
    'senior-route-science': {
      id: 'senior-route-science',
      type: 'event',
      stage: 'senior',
      heading: '理组路线',
      body: ['理组老师敲敲讲桌：“算式别乱飞，你其实很有机会冲高分。”', '你点头如捣蒜，决定不要再把氯气题答成厨房瓦斯外泄。'],
      ctaLabel: '选组去',
      nextSceneId: 'senior-choice'
    },
    'senior-route-book': {
      id: 'senior-route-book',
      type: 'event',
      stage: 'senior',
      heading: '课业路线',
      body: ['导师说你最近有认真样子：“只要稳定，你就是我班上的门面。”', '隔壁同学补一句，门面至少先别在考试时睡着。'],
      ctaLabel: '继续分流',
      nextSceneId: 'senior-choice'
    },
    'senior-route-exam': {
      id: 'senior-route-exam',
      type: 'event',
      stage: 'senior',
      heading: '测验路线',
      body: ['老师先夸你反应快：“等一下别耍宝，大学就在前面。”', '你深吸一口气，准备面对四选一的命运裁决。'],
      ctaLabel: '继续分流',
      nextSceneId: 'senior-choice'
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
      body: [
        '老师严肃地说：“高中是关键阶段，但你要是发挥稳定，我会大力推荐。”',
        '你的学业进入关键阶段，题型升级到四选一。'
      ],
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
      questionIds: ['senior-q1', 'senior-q2', 'senior-q3', 'senior-q4', 'senior-q5'],
      nextSceneId: 'senior-event'
    },
    'senior-event': {
      id: 'senior-event',
      type: 'event',
      stage: 'senior',
      heading: '合格',
      body: [
        '老师笑容难得地灿烂：“合格！这下可以放心冲大学了。”',
        '你在全校广播声中，感觉自己像真正的优等生。'
      ],
      ctaLabel: '查看成绩',
      nextSceneId: 'senior-result'
    },
    'senior-result': {
      id: 'senior-result',
      type: 'result',
      stage: 'senior',
      heading: '高中成绩单',
      sourceQuizSceneId: 'senior-quiz',
      passThreshold: 3,
      excellentThreshold: 5,
      subjects: ['自然', '文学', '理化', '体育', '升学'],
      passBody: ['导师评语：老师非常认可你，这次表现足以报考大学。'],
      failBody: ['导师评语：这次发挥失常，不过老师觉得你还可以再拼一把。'],
      successNextSceneId: 'college-map',
      excellentNextSceneId: 'senior-award',
      failureNextSceneId: 'college-map'
    },
    'senior-award': {
      id: 'senior-award',
      type: 'event',
      stage: 'senior',
      heading: '优等生 5000',
      body: [
        '老师难得激动地说：“优秀生！这 5000 分你拿得理直气壮。”',
        '连隔壁班导师都跑来看看，夸你是学校的门面。'
      ],
      ctaLabel: '升入大学',
      nextSceneId: 'college-map'
    },
    'college-map': {
      id: 'college-map',
      type: 'choice',
      stage: 'college',
      heading: '大学关卡',
      body: ['大学可以先走课程、社团、实验不同路线，老师与同学会给你不同的土味点评。'],
      layout: 'board',
      boardTitle: '大学路线',
      featuredOptionId: 'college-start',
      options: [
        {
          id: 'college-book',
          label: '课程',
          description: '课本与学分',
          icon: 'book',
          nextSceneId: 'college-route-book'
        },
        {
          id: 'college-note',
          label: '社团',
          description: '活动与讲义',
          icon: 'note',
          nextSceneId: 'college-route-note'
        },
        {
          id: 'college-flask',
          label: '实验',
          description: '研究与报告',
          icon: 'flask',
          nextSceneId: 'college-route-flask'
        },
        {
          id: 'college-start',
          label: '冲毕业',
          description: '进入大学主线',
          icon: 'upgrade',
          nextSceneId: 'college-intro'
        },
        {
          id: 'college-exam',
          label: '考核',
          description: '准备大学问答',
          icon: 'exam',
          nextSceneId: 'college-route-exam'
        }
      ]
    },
    'college-route-book': {
      id: 'college-route-book',
      type: 'event',
      stage: 'college',
      heading: '课程路线',
      body: ['教授敲着课本说：“你这学分若都拿下，我就承认你不是来混的。”', '你点头点到差点把笔记本甩出去。'],
      ctaLabel: '进入大学',
      nextSceneId: 'college-intro'
    },
    'college-route-note': {
      id: 'college-route-note',
      type: 'event',
      stage: 'college',
      heading: '社团路线',
      body: ['学长先夸你人缘不错，再提醒你别把社团玩成延毕路线。', '你嘴上说不会，心里已经在想今晚活动几点散场。'],
      ctaLabel: '进入大学',
      nextSceneId: 'college-intro'
    },
    'college-route-flask': {
      id: 'college-route-flask',
      type: 'event',
      stage: 'college',
      heading: '实验路线',
      body: ['实验教授冷冷夸一句：“至少你看起来不像会把器材摔光的人。”', '这句夸奖太另类，害你一时不知道该高兴还是该紧张。'],
      ctaLabel: '进入大学',
      nextSceneId: 'college-intro'
    },
    'college-route-exam': {
      id: 'college-route-exam',
      type: 'event',
      stage: 'college',
      heading: '考核路线',
      body: ['教授翻着成绩单：“你其实有毕业相，别在最后关头演烂戏。”', '你立刻发誓今天不再选那种一看就会被教授瞪的答案。'],
      ctaLabel: '开始考核',
      nextSceneId: 'college-intro'
    },
    'college-intro': {
      id: 'college-intro',
      type: 'intro',
      stage: 'college',
      heading: '大学报到',
      body: [
        '教授翻着成绩单说：“我看你很有料，别一进大学就松掉。”',
        '校园生活开始，毕业与就业的压力接踵而来。'
      ],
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
      questionIds: ['college-q1', 'college-q2', 'college-q3', 'college-q4', 'college-q5'],
      nextSceneId: 'college-event'
    },
    'college-event': {
      id: 'college-event',
      type: 'event',
      stage: 'college',
      heading: '毕业合格',
      body: [
        '教授点头：“太好了，合格了，你总算不是来大学睡四年的。”',
        '同学们起哄叫你请客，你只好先把奖学金护紧。'
      ],
      ctaLabel: '查看成绩',
      nextSceneId: 'college-result'
    },
    'college-result': {
      id: 'college-result',
      type: 'result',
      stage: 'college',
      heading: '大学毕业审查',
      sourceQuizSceneId: 'college-quiz',
      passThreshold: 3,
      excellentThreshold: 5,
      subjects: ['时事', '实验', '社团', '学分', '毕业'],
      passBody: ['教授评语：表现优秀，准予毕业，并建议你直接进社会大展拳脚。'],
      failBody: ['教授评语：虽然常常冒出怪答案，但你总算还是撑到毕业边缘。'],
      successNextSceneId: 'work-map',
      excellentNextSceneId: 'college-award',
      failureNextSceneId: 'work-map'
    },
    'college-award': {
      id: 'college-award',
      type: 'event',
      stage: 'college',
      heading: '奖学金 1800 pts',
      body: [
        '由於成績優秀，所以獲得獎勵。',
        '你抱着奖学金单据，觉得总算没白被教授瞪那么久。'
      ],
      ctaLabel: '进入社会',
      nextSceneId: 'work-map'
    },
    'work-map': {
      id: 'work-map',
      type: 'choice',
      stage: 'work',
      heading: '社会关卡',
      body: ['社会关卡也能先选应征、就业、生活方向，不同路线有不同的主管吐槽与认可。'],
      layout: 'board',
      boardTitle: '社会路线',
      featuredOptionId: 'work-start',
      options: [
        {
          id: 'work-letter',
          label: '应征',
          description: '履历与通知',
          icon: 'letter',
          nextSceneId: 'work-route-letter'
        },
        {
          id: 'work-job',
          label: '就业',
          description: '单位与工作',
          icon: 'job',
          nextSceneId: 'work-route-job'
        },
        {
          id: 'work-heart',
          label: '生活',
          description: '情绪与压力',
          icon: 'heart',
          nextSceneId: 'work-route-heart'
        },
        {
          id: 'work-start',
          label: '冲社会',
          description: '进入工作主线',
          icon: 'upgrade',
          nextSceneId: 'work-intro'
        },
        {
          id: 'work-exam',
          label: '考验',
          description: '准备就业问答',
          icon: 'exam',
          nextSceneId: 'work-route-exam'
        }
      ]
    },
    'work-route-letter': {
      id: 'work-route-letter',
      type: 'event',
      stage: 'work',
      heading: '应征路线',
      body: ['主管看着履历说：“这份履历至少比昨天那个写兴趣是睡到自然醒的强。”', '你听完差点笑出来，但还是努力维持专业表情。'],
      ctaLabel: '报到上班',
      nextSceneId: 'work-intro'
    },
    'work-route-job': {
      id: 'work-route-job',
      type: 'event',
      stage: 'work',
      heading: '就业路线',
      body: ['前辈拍你肩膀：“别怕，主管嘴硬心软，做得好他还是会夸你。”', '你顿时安心一半，另一半拿去准备面对现实。'],
      ctaLabel: '进入职场',
      nextSceneId: 'work-intro'
    },
    'work-route-heart': {
      id: 'work-route-heart',
      type: 'event',
      stage: 'work',
      heading: '生活路线',
      body: ['同事塞给你一杯饮料：“社会很苦，但你看起来还能撑。”', '主管刚好路过，竟也补一句：“嗯，潜力不错。”'],
      ctaLabel: '回到主线',
      nextSceneId: 'work-intro'
    },
    'work-route-exam': {
      id: 'work-route-exam',
      type: 'event',
      stage: 'work',
      heading: '考验路线',
      body: ['主管把资料拍到桌上：“来，看看你到底是不是可造之材。”', '虽然口气凶，但他后面又补一句你最近进步很明显。'],
      ctaLabel: '开始考验',
      nextSceneId: 'work-intro'
    },
    'work-intro': {
      id: 'work-intro',
      type: 'intro',
      stage: 'work',
      heading: '社会新鲜人',
      body: [
        '主管翻着履历说：“不错，我看你还能再磨成一块料。”',
        '毕业之后，人生的考题变成工作与去向。'
      ],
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
      questionIds: ['work-q1', 'work-q2', 'work-q3', 'work-q4', 'work-q5'],
      nextSceneId: 'work-event'
    },
    'work-event': {
      id: 'work-event',
      type: 'event',
      stage: 'work',
      heading: '工作合格',
      body: [
        '主管难得笑了一下：“可以继续用，算你过关。”',
        '你松了一口气，觉得自己总算不是社会边缘人。'
      ],
      ctaLabel: '查看评价',
      nextSceneId: 'work-result'
    },
    'work-result': {
      id: 'work-result',
      type: 'result',
      stage: 'work',
      heading: '社会评价',
      sourceQuizSceneId: 'work-quiz',
      passThreshold: 3,
      excellentThreshold: 5,
      subjects: ['就业', '职场', '人情', '评鉴', '奖励'],
      passBody: ['主管评语：你暂时站稳脚步，而且表现已经值得表扬。'],
      failBody: ['主管评语：虽然一路跌跌撞撞，但你至少还没被现实打趴。'],
      successNextSceneId: 'ending-final',
      excellentNextSceneId: 'ending-final',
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
