# nbedu2

一个面向手机竖屏的《民国教育委员会》风格网页版复刻项目。  
核心目标不是现代简洁 H5，而是偏街机、偏土味、偏热闹的路线闯关答题体验。

## 项目特点

- 手机触屏优先，竖屏布局
- 7 个等级：小学、初中、高中、大学、研究生、博士、博士后
- 每级 30 个路线关卡
- 上下双路线，可交汇、可分叉
- 掷骰前进，落点后进入具体关卡
- 每关 5-7 题，学习关 1 题，Boss 关 7 题
- 小学 2 选，初中 3 选，高中及以上 4 选
- 倒计时答题，最后 5 秒红灯闪烁
- 过关页包含老师点评、同学弹幕、成绩等级
- 每个关卡记录 `A / B / C / D` 等级章
- 内置大量老师评语与学生弹幕文案池

## 当前内容结构

### 玩法

- 封面页进入挑战
- 路线页掷骰并选择路线
- 关卡前有老师/学生对话
- 学习关先讲一个知识点再答题
- 普通关和 Boss 关进入限时答题
- 结算页展示老师点评、弹幕围观和过关等级
- Boss 通过后进入该等级总评，并决定是否升级

### 文案系统

- 老师评语池：`200` 条
- 学生弹幕池：`2000` 条
- 学科覆盖：`语文 / 道法 / 英语 / 历史 / 综合`
- 状态覆盖：`excellent / strong / pass / close / fail`
- 老师人格：`慈师 / 严师 / 戏精 / 老派`
- 学生观众身份：`前排学霸 / 后排损友 / 同桌 / 吃瓜群众 / 观众席`

## 技术栈

- `React 19`
- `TypeScript`
- `Vite`
- `Vitest`

## 目录说明

- [src/components/CampaignGame.tsx](/Users/fish/Documents/FishStudio/AI/2026/020-民国教育委员会/src/components/CampaignGame.tsx)
  主游戏界面与流程渲染
- [src/lib/gameEngine.ts](/Users/fish/Documents/FishStudio/AI/2026/020-民国教育委员会/src/lib/gameEngine.ts)
  路线推进、答题结算、等级升级逻辑
- [src/data/campaign.ts](/Users/fish/Documents/FishStudio/AI/2026/020-民国教育委员会/src/data/campaign.ts)
  关卡路线与题目生成
- [src/data/resultDialogues.ts](/Users/fish/Documents/FishStudio/AI/2026/020-民国教育委员会/src/data/resultDialogues.ts)
  老师评语与学生弹幕内容库
- [src/styles/theme.css](/Users/fish/Documents/FishStudio/AI/2026/020-民国教育委员会/src/styles/theme.css)
  街机风格样式

## 本地开发

安装依赖：

```bash
npm install
```

启动开发环境：

```bash
npm run dev
```

生产构建：

```bash
npm run build
```

本地预览：

```bash
npm run preview
```

运行测试：

```bash
npm run test -- --run
```

## 当前验证状态

最近一次已通过：

- `npm run test -- --run`
- `npm run build`

## GitHub 发布

目标仓库名：

```bash
nbedu2
```

如果本机已登录 GitHub，可直接执行：

```bash
gh repo create nbedu2 --public --source=. --remote=origin --push
```

如果还没有登录，先执行：

```bash
gh auth login
```

然后再创建并推送。
