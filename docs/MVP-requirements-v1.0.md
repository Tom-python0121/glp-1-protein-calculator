# GLP-1 蛋白质参考计算器 · MVP 需求文档

> 版本：开发基线 v1.0
> 日期：2026-12-05（北京时间）
> 来源：本次完整需求讨论及 01–05 工作文档。
> 状态：可用于本地原型开发；不是医学审核或公开数值上线批准。
> 本文收口当前开发范围；与旧草案冲突时，以本文的开发规则为准。证据原文保留在 03，不能用本文件代替文献。

## 1. 产品定义与目标

面向使用 GLP-1 类减重药物、希望理解蛋白质摄入参考的成年用户，提供英文、免登录、手机优先的网页工具。

- 主需求词：`glp 1 protein calculator`。
- 核心体验：输入体重 → 完成适用范围筛查 → 查看参考计算的解释、来源与局限。
- 价值：计算透明、边界清楚，不冒充个性化处方，不承诺减重或保肌效果。
- 首次交付目标：完成可本地运行、可测试、可静态部署的核心页面与支持页；不是首日赚钱或铺满 SEO 页。

### 两个交付阶段

| 阶段 | 可做什么 | 不可做什么 |
|---|---|---|
| A：本地原型，当前授权范围 | 页面、五项筛查、单位切换、状态流转；纯函数内验证候选算术 | 页面向真实用户输出健康参考数值；公开发布生产数值版本 |
| B：公开数值版本，待上线验收 | 根据最终审核的适用范围显示文献参考水平 | 跳过第 13 节，单靠免责声明开启数值输出 |

阶段 A 的结果位统一为 `— g/day`，明确写 `Prototype — reference calculation is not enabled.`，包括水参考在内不展示真实健康数值。候选数值可出现在开发测试断言和证据说明文档中，不伪装为用户结果。

## 2. 决策状态

### 用户已明确确认

- 按手册顺序：需求文档 → MVP → Cloudflare 默认网址验收 → 购买并绑定域名。
- Next.js + Tailwind CSS；静态导出到 Cloudflare Pages。
- 无数据库、登录或服务端存储；用户健康输入仅在浏览器内存存在。
- 不调用 AI 或外部计算 API；不使用 Remove.bg，不需要其 API Key。

### 本文用于原型的收口方案，不等同于用户批准医学上线

- 核心候选：实际体重 kg × 1.2，展示单个参考水平，不制造范围。
- 不引入运动系数、调整体重、理想体重或症状修正。
- 饮水不做按体重计算；首版原型仅保留教育说明区，最终是否展示 NAM 表待验收。
- 不收邮箱、不放 waitlist；不收无用途的身高和性别。
- 暂不安装 GA 或其他第三方分析、录屏脚本；后续接入单独验收隐私。

## 3. 用户流程与状态

首页 → 输入当前体重及单位 → 回答五项筛查 → 点击 `View reference` → 查看原型结果位、解释及来源。

状态至少包括：`initial`、`invalid`、`incomplete`、`excluded`、`prototype-result`。生产态 `reference-result` 默认关闭，必须完成上线验收后才能启用。

- 未完成全部筛查：不产生结果，点击按钮后指出未答问题。
- 任一 Yes 或 Not sure：阻断计算结果，显示对应转介说明。
- 输入无效：显示字段错误，不显示旧结果。
- 所有筛查为 No 且输入有效：阶段 A 显示占位结果与解释。
- 修改体重或任一答案：立即使旧结果失效；有排除项则直接显示转介说明，否则需要重新点击。
- 单纯切换单位：保持同一规范化体重，不触发一次新的健康估算，不因显示舍入改变结果；初始空值切换后仍为空。
- 返回某项未回答状态：清空旧结果；不能保留先前“通过”的状态。

## 4. 输入与校验

### 4.1 体重

- 单位：kg / lb；默认 lb，允许切换。
- 精确换算：1 lb = 0.45359237 kg。
- 内部以 kg 保存规范化数值，不以舍入后的单位显示值回写。
- 原型技术校验范围：20 ≤ kg ≤ 300。这仅用于有限输入与交互测试，不代表该范围均有临床适用依据。
- 空白、负数、零、非有限值、超范围均无效。
- 只接受完整普通十进制数字；允许前导零、首尾空格和尾部小数点（如 `070.`），拒绝科学计数法、`70abc`、千位逗号及混合单位字符串。
- 先验证完整格式，再转换为数值；禁止直接用 `parseFloat` 接受部分字符串。
- 输入精度不截断，最终显示时才舍入。单位切换时输入框可显示一位小数，保留原始规范化数值，用户实际编辑时再解析新值。
- 错误文字示例：`Enter a valid weight within this prototype's supported input range.` 不称“医学正常范围”。

### 4.2 五项适用范围筛查

每项 Yes / No / Not sure，无默认值，全部必答：

1. `Are you under 19 years old?`
2. `Are you pregnant or breastfeeding?`
3. `Do you have a known kidney condition?`
4. `Has a clinician advised you to limit protein or fluids?`
5. `Are you following a very-low-calorie diet or severely restricting your food intake?`

第 5 项附帮助：不以某个热量数值作为判断界限；不确定时选择 Not sure 并咨询专业人员。

19+ 是当前原型的保守产品边界，不表述成已证实的统一医学年龄要求。排除清单不是全面诊断筛查；全 No 不等于确认医学安全。上线前另核对进食障碍等需补充的人群边界，不在此暗称已有完整筛查。

### 4.3 转介显示

- 第 1–4 项任一 Yes / Not sure：显示 A，一次即可。
- 第 5 项 Yes / Not sure：显示 B。
- 两组同时触发：A 后接 B，不显示结果数值。
- A：`This tool is not designed for your situation based on the answers provided. Please discuss protein and fluid needs with your doctor or a registered dietitian.`
- B：`The review behind this reference discusses people who are not undergoing extreme calorie restriction. If you are severely restricting food intake, or are unsure, please discuss your needs with your doctor or a registered dietitian.`

## 5. 候选计算及证据表达

### 5.1 算术规格

```
weightKg = unit === 'lb' ? input × 0.45359237 : input
referenceGrams = weightKg × 1.2
displayGrams = Math.round(referenceGrams)
```

这套算术仅在开发测试中启用；生产可见性单独受控，不能因函数测试通过就自动上线。

### 5.2 来源与性质

Grosicki et al. 2024, *Sculpting success: the importance of diet and physical activity to support skeletal muscle health during weight loss with new generation anti-obesity medications.*

- DOI：[10.1016/j.cdnut.2024.104486](https://doi.org/10.1016/j.cdnut.2024.104486)
- [PMC 原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC11609469/)
- 所采用原句讨论实际体重每公斤 1.2 g/day 的最低摄入水平，前提是不处于极端热量限制。
- 这是综述作者的实用建议，不是唯一最佳算法，也不是个体最低安全线或完整需要量。
- 作者承认实际体重法可能高估超重/肥胖人群需要量，个体差异和减重药物专属证据不足。
- 不以 Table 1 的 Muscogiuri 引用支持实际体重系数；其转述差异见 03 的 R8，尚需独立复核。

### 5.3 结果说明

生产结果标签候选：`Weight-based reference from a published review`。

紧邻主数字、不可折叠：

> `This is the result of applying a reference level discussed in one review to the weight entered. It is not your personal requirement or a minimum you must meet. The review's recommendation excludes extreme calorie restriction.`

始终可见局限：

> `Using actual body weight may overestimate protein needs in people with overweight or obesity. Individual needs vary, and evidence specific to weight-loss medications remains limited. Discuss an appropriate intake with your clinician or registered dietitian.`

原文中的“最低水平”在来源展开区准确说明，不以 `Your minimum`、`You need at least` 或醒目承诺呈现。运动与抗阻训练仅作有来源的教育说明，不做自动加成，不说没有训练蛋白质就毫无作用。

### 5.4 极端输入：上线前待定，不自造证据范围

- 删除旧草案的“40–199 kg 属研究典型范围”及“超出研究范围”提示；没有证据证明这两个边界。
- 不设无依据的 40/200 kg 医学分档，也不截断结果伪称安全封顶。
- 20–300 kg 是原型技术范围，不能作为整个范围获准输出的理由。
- 上线前需结合证据与专业审阅确定生产适用范围、超范围阻断规则；若未完成，生产数值保持关闭。
- 不向用户要求“确认接受风险”来绕过适用性限制。

## 6. 饮水与图片

- 首版不计算个性化饮水量；不增加性别输入来选择固定参考值。
- 原型可放“总水包含食物与饮料、参考量不等于个体处方”的说明占位。
- NAM 固定表若后续保留，需核对原表年龄组、总水与饮料口径，并明示未设 UL 不代表任意饮用均安全；不阻塞核心原型。
- 无图片上传、去背景、生成或缓存需求。装饰图可随站点静态部署，不需要内存图片处理流水线或 Remove.bg。

## 7. 页面和视觉

| 页面 | 路径 | MVP 内容 |
|---|---|---|
| 首页 | `/` | 输入、筛查、结果状态、局限、FAQ、来源入口 |
| 计算依据 | `/how-it-works` | 算术、原文出处、适用性、局限与审核日期 |
| 关于 | `/about` | 真实产品介绍，不虚构美国执业资质、团队或医学审查背书 |
| 联系 | `/contact` | 实际联系渠道；未知邮箱标待配置，禁止虚构 |
| 隐私 | `/privacy` | 本地处理、托管请求元数据、第三方服务实际情况 |
| 条款 | `/terms` | 使用边界，不声称可免除所有责任 |
| 免责声明 | `/disclaimer` | 教育参考，不能替代诊疗 |

- 英文界面，手机优先，360 px 无横向滚动。
- 风格简洁、可信、可读；不用药物广告风格、前后对比照片或治愈承诺。
- H1 → 简介 → 输入和筛查 → 简短免责声明 → 结果 → 来源与 FAQ。
- 允许首屏先露出体重输入；不要求所有筛查在每种手机首屏塞下。
- 键盘可操作；单选组有明确标签，结果变化由辅助技术感知；错误不只用颜色表示。
- 15 页计划为后续：首页 1 + 长尾 11 + 变现 3；支持页另计。首版不要求全部完成。

## 8. 技术与部署

- Next.js + TypeScript + Tailwind CSS；静态导出（`output: 'export'`），构建结果为静态文件。
- 正文构建时预渲染成 HTML，交互在浏览器运行；不用每请求服务端渲染、API Routes、Server Actions 或数据库。
- 计算、输入解析、筛查和格式化拆成可单测的独立函数。
- 当前仅创建本地项目与原型；仓库创建、推送、公开部署在对应步骤按用户授权进行。
- Cloudflare Pages 部署前验证静态导出兼容性；先默认网址，验收后再买域名绑定。
- 不在聊天中索取明文 Token；优先现有登录/集成，必要凭证按安全方式配置，不写入前端、文档或版本库。
- 无外部计算 API、密钥、服务端存储；首版无需 Remove.bg、Creem、PayPal 或 Google OAuth。

## 9. 数据和隐私

- 输入、筛查与结果仅存在当前页面的浏览器内存。
- 不写 URL、cookie、localStorage、sessionStorage；不打印健康输入到控制台或发送到错误报告。
- 不将健康值、筛查状态或结果发送到统计事件或用户属性。
- 点击计算不触发网络请求；字体与装饰资源尽量本地部署。
- 刷新后应用状态为空；须测试浏览器自动恢复表单，不能只靠“不使用存储”宣称一定清空。
- Cloudflare 的正常页面请求可能含 IP 等元数据，因此不声称“整个网站零数据收集”或“没有任何服务器日志”。
- GA 等未来独立评估，默认不安装，不启用表单自动追踪或会话录屏。

## 10. SEO 与内容

- title：`GLP-1 Protein Calculator — Weight-Based Reference`。
- H1：`GLP-1 Protein Calculator`。
- 简介自然包含 `protein intake`、`while on GLP-1`，不堆词。
- title/H1/URL/meta 不用药品商品名；不假称药企关联或认可。
- 每页唯一 title、description，配置 robots、sitemap、canonical；域名未知时不得虚构正式 canonical 域名。
- 本地原型不公开；若需分享预览，防止被当成生产版本，配置不索引且不发送 sitemap 至 GSC。noindex 不是访问控制。
- 来源标注实际复核日期，不把旧审查状态表述为当前事实。
- 不承诺排名、流量、健康效果或收费转化。

## 11. 验收测试

本文覆盖旧 04 中与之冲突的四项筛查、身高/性别输入、40/200 kg 证据分档、未定科学计数法等规则；04 可作为历史测试素材，不直接全量照抄。

### 11.1 纯函数数值测试（不代表获准展示）

| 输入 | 期望 |
|---|---|
| 70 kg | 84 g |
| 100 kg | 120 g |
| 150 lb | kg 全精度 68.0388555；参考量约 81.6466266，显示 82 g |
| 20 kg / 300 kg | 算术为 24 / 360 g；原型界面仍显示占位，不能以此断言适用 |
| 空、0、负值、NaN、Infinity、超技术范围 | 无效，不产生结果 |
| `70abc`、`7e1`、`70 kg` | 完整格式验证失败 |
| `070.`、`70.555` | 接受，不截断计算精度 |

lb 转 kg 以精确常数为准，数值断言采用合理浮点容差；UI 结果按约定舍入。单位切换保留规范化值，在半克舍入临界点测试往返，不通过反复舍入改变结果。

### 11.2 筛查与状态

- 五项均未答或部分未答：不产生结果。
- 全 No：原型显示占位结果；不显示真实健康数值。
- 第 1–4 项各自 Yes / Not sure：A；第 5 项 Yes / Not sure：B。
- 两组同时触发：A+B，顺序和去重正确。
- 先显示结果再改答案、清空答案或编辑体重：旧结果立即失效。
- 排除项改回 No：必须再次点击，不回显旧结果。
- kg/lb 切换前后状态与规范化体重一致。

### 11.3 页面、隐私及部署

- 360 px、桌面、键盘与读屏基本流程通过；结果提示可感知。
- 不执行 JavaScript 时，正文和来源说明仍可读。
- 网络检查：计算、筛查和输入修改不上传任何数据。
- 刷新后输入、筛查和结果清空；无本地存储、cookie 或日志中的健康值。
- Lighthouse 移动端 Performance 目标 ≥85、Accessibility ≥95；记录测试环境，不只靠分数判断可用性。
- 静态构建成功，默认网址所有支持页直接访问和刷新正常。
- 原型标识始终可见，公开数值开关默认关闭；构建测试防止误开启。

## 12. 交付清单与顺序

1. 本地项目、运行说明、静态构建说明。
2. 首页及 6 个支持页；未知联系信息以配置待办记录。
3. 输入/换算/五项筛查/原型结果状态，来源与局限说明。
4. 纯函数测试、交互测试与隐私检查记录。
5. 本地验收后，再安排 Cloudflare 默认网址部署。
6. 生产数值验收通过后，才启用真实结果、正式域名与搜索提交。

## 13. 公开数值上线门槛

- [ ] 用户明确接受“文献参考水平单点”这一产品形态；不能把 AI 建议或“再看看”记为已批准。
- [ ] 最终来源、英文文案与适用范围完成核对；本文件不构成医学或法律意见。
- [ ] 独立核对 R8 转述差异；不把它误当作模型甲系数的正面依据。
- [ ] 生产体重适用范围与超范围阻断方式有依据或专业审阅结论；未确定不启用真实数值。
- [ ] 筛查范围与极端热量限制的可理解性完成审阅，不宣称全 No 即安全。
- [ ] 若展示饮水表，核对 NAM 年龄组与总水口径；否则不展示数值且不收性别。
- [ ] 所有适用测试通过，英文来源说明、联系方式与法务页无占位或虚构事实。
- [ ] 用户授权公开部署；部署前清楚区分原型与生产版本。

未通过时：继续保留本地原型、展示占位，不靠免责声明绕过。

## 14. 非首版范围

登录、支付、订阅、食谱生成、备餐/采购清单生成、药名分页、个性化饮水、症状自动调整、运动系数、体成分估算、热量下限、多语言、图片上传、去背景、补剂推广、邮箱收集、第三方行为分析。

后续变现仍优先餐单、备餐、采购清单，不因本次整理自动转向补剂推广。
