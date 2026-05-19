import type { NodeKind, Subject } from '../domain/campaign';

export type ResultGrade = 'A' | 'B' | 'C' | 'D';
export type ResultOutcome = 'excellent' | 'strong' | 'pass' | 'close' | 'fail';
export type BarrageTone = 'gold' | 'warm' | 'pink' | 'cool';
type TeacherPersona = '慈师' | '严师' | '戏精' | '老派';

interface TeacherCommentEntry {
  id: string;
  subject: Subject;
  outcome: ResultOutcome;
  text: string;
}

interface StudentBarrageEntry {
  id: string;
  subject: Subject;
  outcome: ResultOutcome;
  emotion: string;
  tone: BarrageTone;
  text: string;
}

export interface ResultBarrageLine {
  tone: BarrageTone;
  text: string;
}

export const RESULT_DIALOGUE_SUBJECTS: Subject[] = ['语文', '道法', '英语', '历史', '综合'];
export const RESULT_OUTCOMES: ResultOutcome[] = ['excellent', 'strong', 'pass', 'close', 'fail'];

const teacherOpeners: Record<ResultOutcome, readonly string[]> = {
  excellent: [
    '老师拍着讲台笑开了：“',
    '老师把粉笔一转，眼睛都亮了：“'
  ],
  strong: [
    '老师满意地点头：“',
    '老师扶了扶眼镜，明显放心了：“'
  ],
  pass: [
    '老师把语气放缓：“',
    '老师背着手点了点头：“'
  ],
  close: [
    '老师叹了口气，但还是耐心提醒：“',
    '老师揉了揉太阳穴，还是先鼓励你：“'
  ],
  fail: [
    '老师先把表情稳住，再开口：“',
    '老师虽然皱了皱眉，语气却没重下来：“'
  ]
};

const teacherFocuses: Record<Subject, Record<ResultOutcome, readonly string[]>> = {
  语文: {
    excellent: ['这门的审题眼力亮得像开灯', '这门的句意和成语都被你掐得死死的'],
    strong: ['这门的语感已经顺起来了', '这门的成语判断终于有章法了'],
    pass: ['这门总算没再一路乱撞', '这门起码知道先抓关键词了'],
    close: ['这门明明都摸到门口了，就是手还差一点稳', '这门的句意其实看见了，就是临门一脚没压住'],
    fail: ['这门又被成语和句意绕进去了', '这门的审题还是容易被怪选项拐跑']
  },
  道法: {
    excellent: ['这门的是非分寸被你拿得稳稳当当', '这门的责任和尊重都答得很有样子'],
    strong: ['这门的判断终于不飘了', '这门的分寸感已经站住脚了'],
    pass: ['这门总算知道先往靠谱的方向选了', '这门起码没被离谱选项拐去外太空'],
    close: ['这门的原则其实都摸到了，就是最后那一下还不够硬', '这门看着像懂了，临门却又犹豫了一下'],
    fail: ['这门又差点把原则题写成玩笑题', '这门还是容易被花里胡哨的选项骗偏']
  },
  英语: {
    excellent: ['这门的单词和语感像突然装上了电', '这门的句子被你接得又稳又顺'],
    strong: ['这门的词义终于不再打架了', '这门的基础语感已经连上线了'],
    pass: ['这门总算没把句子拐去西瓜地', '这门至少知道先看常见表达了'],
    close: ['这门单词都快认出来了，就是最后一步还容易打滑', '这门句子结构其实摸到了，临场还是差半口气'],
    fail: ['这门又把英语答成了神秘咒语', '这门还是容易被离谱翻译带跑偏']
  },
  历史: {
    excellent: ['这门的时间线被你捋得明明白白', '这门的人物和事件像排队一样站整齐了'],
    strong: ['这门终于没再把朝代拧成毛线团', '这门的人物关系已经能对上号了'],
    pass: ['这门起码知道先认时间再认人了', '这门总算没把前后顺序背反到天边去'],
    close: ['这门脉络其实都看见了，就是最后还是手滑了一下', '这门差一点就能把前因后果串起来了'],
    fail: ['这门又把时间线打成了麻花', '这门的人物和事件还是容易乱认亲']
  },
  综合: {
    excellent: ['这门的审题节奏被你捏得特别稳', '这门的判断力像是突然装上了准星'],
    strong: ['这门的稳劲已经出来了', '这门终于知道先审题再动手了'],
    pass: ['这门至少没再一头撞进怪选项里', '这门总算学会先踩刹车再作答了'],
    close: ['这门明明快稳住了，结果最后还是急了一拍', '这门判断已经接近对路，只差收口更稳'],
    fail: ['这门还是容易被花活选项带着跑', '这门一着急就会把题意看歪']
  }
};

const teacherClosers: Record<ResultOutcome, readonly string[]> = {
  excellent: [
    '这关你是真给我长脸。”',
    '继续这么冲，荣誉榜都快给你留位置了。”'
  ],
  strong: [
    '这股稳劲很好，再抬一口气就是更高评价。”',
    '你这回答得有板有眼，老师心里是踏实的。”'
  ],
  pass: [
    '先把这种稳法记住，后面照样能一路过。”',
    '过线不丢人，能稳住就说明你开始会做题了。”'
  ],
  close: [
    '差这一口气最可惜，下次把细节抠紧就上去了。”',
    '这次已经摸到门槛了，再稳一点就能翻身。”'
  ],
  fail: [
    '这回先把教训记牢，下一关别再被离谱选项拐走。”',
    '分数不好看不代表没救，回头把关键点补上还能翻回来。”'
  ]
};

const kindTeacherAddOns: Record<NodeKind, Partial<Record<ResultOutcome, string>>> = {
  challenge: {},
  study: {
    excellent: ' 老师又补了一句：“学习关都能讲得这么透，后面答题更要顶住。”',
    strong: ' 老师顺手敲了敲黑板：“这类小灶关吃透了，后面就能少慌。”',
    pass: ' 老师提醒你：“学习关求的是学到手，不是只求擦线过。”',
    close: ' 老师安抚你：“先把这口小灶汤喝明白，下一次就不容易滑。”',
    fail: ' 老师摆摆手：“学习关翻一下也正常，把知识点捡起来最要紧。”'
  },
  boss: {
    excellent: ' 老师激动得差点把升级印章拍飞：“Boss 台面都被你压住了！”',
    strong: ' 老师压低声音夸你：“Boss 面前还能这么稳，已经很像样了。”',
    pass: ' 老师松了口气：“Boss 能过就是本事，先把升级资格抓住。”',
    close: ' 老师拍了拍你的肩：“Boss 就差临门一脚，回去补刀还能翻盘。”',
    fail: ' 老师叮嘱你：“Boss 战翻车最要紧的是别怂，补完这一轮再回来打。”'
  }
};

const teacherPersonas: readonly TeacherPersona[] = ['慈师', '严师', '戏精', '老派'];

const teacherPersonaAddOns: Record<TeacherPersona, Record<ResultOutcome, readonly string[]>> = {
  慈师: {
    excellent: [' 老师笑得像发喜报：“这股亮堂劲，继续保持，别把心气掉下来。”', ' 老师把声音放得更柔：“你这回真争气，老师看着都舒坦。”'],
    strong: [' 老师温声补一句：“稳稳地抬上去，你离更高一档真不远。”', ' 老师眼神都柔下来：“这节奏很对，慢慢冲也能冲漂亮。”'],
    pass: [' 老师安稳点头：“先稳住，比什么都强，接下来一关一关补上。”', ' 老师把粉笔轻轻搁下：“能过就是进步，别嫌慢，往前走就行。”'],
    close: [' 老师还是护着你：“就差这一口气，别急着否定自己。”', ' 老师低声劝你：“差一点最磨人，但也最说明你快摸到了。”'],
    fail: [' 老师先护住场子：“翻一下不丢人，人别先垮，咱们还能补。”', ' 老师摆摆手安抚你：“别先吓自己，把坑记住，下一把就能少摔。”']
  },
  严师: {
    excellent: [' 老师敲了敲桌沿：“很好，但别飘，再飘我照样抓你重做。”', ' 老师压住笑意：“这次像样，下一关照这个标准来。”'],
    strong: [' 老师提醒得很硬：“这只是稳，不是满分，后面别松。”', ' 老师干脆利落地说：“有进步，但还没到你能自满的时候。”'],
    pass: [' 老师板着脸点头：“过线归过线，粗心这毛病还得治。”', ' 老师把话挑明：“先别庆功，这档只能算及格往上蹭。”'],
    close: [' 老师眉头一皱：“差这一口气，多半不是不会，是不够稳。”', ' 老师声音压下来：“回去把毛病一条条记清楚，下次别再犯重样的。”'],
    fail: [' 老师敲黑板提醒：“翻车不是节目，错因必须给我弄明白。”', ' 老师把话说死：“这回问题不在运气，在你没把心放稳。”']
  },
  戏精: {
    excellent: [' 老师差点把袖子一甩：“这一关打得像戏台主角登场，亮得我眼睛都晃了！”', ' 老师夸张吸气：“好家伙，刚才那一套答法，差点让我以为状元现场附体！”'],
    strong: [' 老师像报幕一样抬手：“这一段发挥，有点高手亮相的意思了！”', ' 老师眉毛一挑：“你这股稳劲，已经够把观众席情绪带起来了！”'],
    pass: [' 老师长出一口气：“哎哟，总算没把我这颗老心脏吓飞出去！”', ' 老师拍了拍胸口：“行，算你把场子兜住了，下一幕别再抖。”'],
    close: [' 老师一摊手：“这剧情明明都要反转成功了，偏偏最后卡在门槛上！”', ' 老师忍不住叹：“差一点点，真像烟花点着了又缩回去。”'],
    fail: [' 老师扶额叹气：“这一关答得像喜剧包袱连环响，我都替你捏汗。”', ' 老师抬头望天：“你这翻车动静，差点把整个舞台灯都晃下来。”']
  },
  老派: {
    excellent: [' 老师慢悠悠点头：“这才像个读书人的路数，稳、正、见功底。”', ' 老师捋着气息道：“答得有规矩，有章法，不浮不躁，这就好。”'],
    strong: [' 老师端着架子夸你：“这回算是见出几分火候了，继续磨。”', ' 老师语气沉稳：“底子在往上长，这股劲别断。”'],
    pass: [' 老师不紧不慢地说：“先过门槛，后修筋骨，读书本就不是一口吃成。”', ' 老师点到为止：“虽不算漂亮，总算入了正道。”'],
    close: [' 老师缓缓叹道：“文章只差收束，答题只差定神，可惜就可惜在这儿。”', ' 老师低声提醒：“火候未足，心又略浮，所以临门差了半寸。”'],
    fail: [' 老师摇头道：“基础未牢，心神又散，自然容易一脚踩空。”', ' 老师慢慢说道：“读题不深，落笔太急，所以才让花招骗了去。”']
  }
};

const barrageSpeakers = [
  {
    label: '前排学霸',
    lead: {
      excellent: '我先把笔记本合上，',
      strong: '按我的草稿标准看，',
      pass: '照这个做题节奏看，',
      close: '我在前排都替你悬着一口气，',
      fail: '我连草稿纸都停住了，'
    }
  },
  {
    label: '后排损友',
    lead: {
      excellent: '你小子今天像偷吃了答案光环，',
      strong: '我在后排都坐直了，',
      pass: '行，这回总算把场子兜住了，',
      close: '我都替你把椅子腿抠弯了，',
      fail: '这动静大得我后排瓜子都掉了，'
    }
  },
  {
    label: '同桌',
    lead: {
      excellent: '我现在想把你卷子供起来，',
      strong: '这把你真有点像样，',
      pass: '总算稳住了，我刚才手心都出汗，',
      close: '你明明都快摸到正确答案了，',
      fail: '我同桌位都跟着你抖了一下，'
    }
  },
  {
    label: '吃瓜群众',
    lead: {
      excellent: '这个现场已经像颁奖晚会，',
      strong: '这波围观价值很高，',
      pass: '行吧，这场至少没白看，',
      close: '又好笑又可惜，我都替你吸凉气，',
      fail: '我抱着瓜都不敢眨眼，'
    }
  },
  {
    label: '观众席',
    lead: {
      excellent: '全场气氛已经被点着了，',
      strong: '看台这边已经有人开始鼓掌了，',
      pass: '至少老师那口气是松下来了，',
      close: '全场都替你差这一拍，',
      fail: '看台这边都跟着倒吸气，'
    }
  }
] as const;

const barrageEmotionProfiles: Record<
  ResultOutcome,
  ReadonlyArray<{ emotion: string; tone: BarrageTone; prefix: string }>
> = {
  excellent: [
    { emotion: '崇拜', tone: 'gold', prefix: '我人都看直了，' },
    { emotion: '兴奋', tone: 'warm', prefix: '这波太亮了，' },
    { emotion: '震惊', tone: 'pink', prefix: '离谱到我想起立，' },
    { emotion: '服气', tone: 'cool', prefix: '这下真得认了，' }
  ],
  strong: [
    { emotion: '佩服', tone: 'gold', prefix: '这把够稳，' },
    { emotion: '羡慕', tone: 'pink', prefix: '我已经开始眼红，' },
    { emotion: '调侃', tone: 'warm', prefix: '你小子今天有点东西，' },
    { emotion: '看好', tone: 'cool', prefix: '这节奏很像要起飞，' }
  ],
  pass: [
    { emotion: '松气', tone: 'warm', prefix: '好歹稳住了，' },
    { emotion: '鼓劲', tone: 'gold', prefix: '这口气接住就对了，' },
    { emotion: '打趣', tone: 'pink', prefix: '差点把我也看紧张，' },
    { emotion: '围观', tone: 'cool', prefix: '能过就是真本事，' }
  ],
  close: [
    { emotion: '可惜', tone: 'pink', prefix: '哎呀就差一口气，' },
    { emotion: '安慰', tone: 'warm', prefix: '别急别急，' },
    { emotion: '着急', tone: 'cool', prefix: '我在旁边都替你抠脚了，' },
    { emotion: '半笑', tone: 'gold', prefix: '这局真是又好笑又可惜，' }
  ],
  fail: [
    { emotion: '看戏', tone: 'pink', prefix: '节目效果直接拉满，' },
    { emotion: '安慰', tone: 'warm', prefix: '先别灰心，' },
    { emotion: '震惊', tone: 'cool', prefix: '我刚才差点把汽水喷出来，' },
    { emotion: '调侃', tone: 'gold', prefix: '这翻车声我隔壁班都听见了，' }
  ]
};

const barrageSubjectObservations: Record<Subject, Record<ResultOutcome, readonly string[]>> = {
  语文: {
    excellent: ['语文这回把成语拿捏得像开卷答案', '语文连句意都被他抓得服服帖帖'],
    strong: ['语文这把终于不跟成语互相伤害了', '语文审题明显开始有眼神了'],
    pass: ['语文总算没再一路滑到离谱答案里', '语文这次起码知道先看关键词了'],
    close: ['语文明明已经摸到意思了，最后还是手抖了一下', '语文这局像是和正确答案擦肩而过'],
    fail: ['语文又把成语拧成了麻花', '语文这回连句意都差点看反了']
  },
  道法: {
    excellent: ['道法这回像把分寸尺揣兜里了', '道法题被他答得像德育宣传栏发光'],
    strong: ['道法这把终于不往离谱星球跑了', '道法题里的分寸感算是站住了'],
    pass: ['道法总算先挑靠谱答案了', '道法这次起码没把原则题做成段子题'],
    close: ['道法原则都摸到了，最后还是差一点点火候', '道法看着快稳住了，偏偏最后又晃了一下'],
    fail: ['道法又差点把是非题答成综艺节目', '道法还是容易被花活选项拐跑']
  },
  英语: {
    excellent: ['英语这回像突然装上了字幕机', '英语句子被他接得比广播还顺'],
    strong: ['英语这把终于没和单词互相翻脸', '英语语感明显接上线了'],
    pass: ['英语总算没把句子拐去西瓜地', '英语这次起码知道常见表达长什么样了'],
    close: ['英语明明快认出来了，最后还是滑了一下', '英语这局像单词刚到嘴边又飞了'],
    fail: ['英语又被他答成了神秘天书', '英语这回单词和拼音差点打起来']
  },
  历史: {
    excellent: ['历史时间线被他捋得像拉直的电线', '历史人物关系这回排得比早操队还齐'],
    strong: ['历史这把终于没把朝代缠成毛线球', '历史人物和事件总算能对上号了'],
    pass: ['历史起码先认时间再认人了', '历史这回总算没把前后顺序背到天边去'],
    close: ['历史脉络都快接上了，偏偏最后一格掉线', '历史这局像差一口气就能把顺序排整齐'],
    fail: ['历史又把时间线打成了麻花', '历史人物关系这回又乱认亲了']
  },
  综合: {
    excellent: ['综合题这回像被他装上了自动审题器', '综合判断被他按得稳得发亮'],
    strong: ['综合题这把终于知道先踩刹车了', '综合判断明显没那么容易飘了'],
    pass: ['综合题总算没一头撞进怪选项里', '综合这次起码知道先稳一下再选了'],
    close: ['综合题眼看就稳住了，结果最后还是滑了一步', '综合这局像是快压对了又急了一拍'],
    fail: ['综合题又被怪选项牵着鼻子跑', '综合判断这回还是有点刹不住车']
  }
};

const barragePunchlines: Record<ResultOutcome, readonly string[]> = {
  excellent: [
    '老师嘴角都压不住了 😂',
    '我怀疑荣誉榜今晚要临时加框 ✨'
  ],
  strong: [
    '再来一把估计就能把评语炸成彩虹了 😎',
    '这稳法看着就像偷偷开了课代表模式 📣'
  ],
  pass: [
    '先把这股命保住，后面还真有戏 🙂',
    '老师那口气明显松下来了 😮‍💨'
  ],
  close: [
    '下次只要别手滑，立刻就能翻回来 😤',
    '老师现在像是想夸你又想敲你一下 🙈'
  ],
  fail: [
    '老师的粉笔估计都替你心梗了一下 🤡',
    '但说实话，我已经开始期待你下一关反杀了 🎪'
  ]
};

export const teacherCommentPool: TeacherCommentEntry[] = RESULT_DIALOGUE_SUBJECTS.flatMap((subject) =>
  RESULT_OUTCOMES.flatMap((outcome) =>
    teacherOpeners[outcome].flatMap((opener, openerIndex) =>
      teacherFocuses[subject][outcome].flatMap((focus, focusIndex) =>
        teacherClosers[outcome].map((closer, closerIndex) => ({
          id: `teacher-${subject}-${outcome}-${openerIndex}-${focusIndex}-${closerIndex}`,
          subject,
          outcome,
          text: `${opener}${subject}${focus}，${closer}`
        }))
      )
    )
  )
);

export const studentBarragePool: StudentBarrageEntry[] = RESULT_DIALOGUE_SUBJECTS.flatMap((subject) =>
  RESULT_OUTCOMES.flatMap((outcome) =>
    barrageSpeakers.flatMap((speaker, speakerIndex) =>
      barrageEmotionProfiles[outcome].flatMap((emotion, emotionIndex) =>
        barrageSubjectObservations[subject][outcome].flatMap((observation, observationIndex) =>
          barragePunchlines[outcome].map((punchline, punchlineIndex) => ({
            id: `barrage-${subject}-${outcome}-${speakerIndex}-${emotionIndex}-${observationIndex}-${punchlineIndex}`,
            subject,
            outcome,
            emotion: emotion.emotion,
            tone: emotion.tone,
            text: `${speaker.label}：${speaker.lead[outcome]}${observation}，${punchline}`
          }))
        )
      )
    )
  )
);

export function classifyResultOutcome(
  grade: ResultGrade,
  passed: boolean,
  excellent: boolean
): ResultOutcome {
  if (excellent || grade === 'A') {
    return 'excellent';
  }
  if (grade === 'B') {
    return 'strong';
  }
  if (passed) {
    return 'pass';
  }
  if (grade === 'C') {
    return 'close';
  }
  return 'fail';
}

export function pickTeacherEncouragement({
  subject,
  grade,
  passed,
  excellent,
  kind,
  seed
}: {
  subject: Subject;
  grade: ResultGrade;
  passed: boolean;
  excellent: boolean;
  kind: NodeKind;
  seed: string;
}) {
  const outcome = classifyResultOutcome(grade, passed, excellent);
  const pool = teacherCommentPool.filter((entry) => entry.subject === subject && entry.outcome === outcome);
  const base = pickBySeed(pool, `${seed}-${subject}-${outcome}-${kind}`)?.text ?? '老师点了点头：“先稳住，下一关继续补回来。”';
  const addOn = kindTeacherAddOns[kind][outcome] ?? '';
  const persona = pickBySeed(teacherPersonas, `${seed}-${subject}-${outcome}-persona`) ?? '慈师';
  const personaTail = pickBySeed(
    teacherPersonaAddOns[persona][outcome],
    `${seed}-${subject}-${outcome}-${kind}-${persona}`
  ) ?? '';
  return `${base}${addOn}${personaTail}`;
}

export function buildResultBarrageLines({
  subject,
  grade,
  passed,
  excellent,
  seed,
  count = 10
}: {
  subject: Subject;
  grade: ResultGrade;
  passed: boolean;
  excellent: boolean;
  seed: string;
  count?: number;
}) {
  const outcome = classifyResultOutcome(grade, passed, excellent);
  const pool = studentBarragePool.filter((entry) => entry.subject === subject && entry.outcome === outcome);
  const selected = pickSeries(pool, `${seed}-${subject}-${outcome}`, count);

  return selected.map((entry) => ({
    tone: entry.tone,
    text: entry.text
  }));
}

function pickBySeed<T>(items: readonly T[], seed: string) {
  if (items.length === 0) {
    return null;
  }

  return items[hashString(seed) % items.length] ?? null;
}

function pickSeries<T>(items: readonly T[], seed: string, count: number) {
  if (items.length === 0 || count <= 0) {
    return [];
  }

  const start = hashString(seed) % items.length;
  const step = items.length % 2 === 0 ? 7 : 5;

  return Array.from({ length: Math.min(count, items.length) }, (_, index) => {
    const item = items[(start + index * step) % items.length];
    return item;
  });
}

function hashString(seed: string) {
  let hash = 0;

  for (const char of seed) {
    hash = (hash * 33 + char.charCodeAt(0)) >>> 0;
  }

  return hash;
}
