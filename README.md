# GLP-1 Protein Calculator

一个英文出海工具站的原型：解释「按体重估算的蛋白质摄入参考水平」是怎么算出来的、出处是哪篇综述、它有哪些局限。

当前是**原型阶段**：结果位显示 `— g/day` 和 `Prototype — reference calculation is not enabled.`，不向访客输出任何真实的健康数值。需求与上线门槛见 [docs/MVP-requirements-v1.0.md](docs/MVP-requirements-v1.0.md)。

## 技术栈

- Next.js 16（App Router）+ React 19 + TypeScript
- Tailwind CSS 4（通过 `@tailwindcss/turbopack` 接入）
- Vitest（纯函数单元测试）
- 静态导出（`output: "export"`），没有 API Routes、Server Actions 和数据库

## 本地运行

需要 Node.js 22.12 或以上版本（由 ESLint 10 与 Vitest 5 的版本要求决定）。

```bash
npm install
npm run dev
```

打开 http://localhost:3000 。

## 常用命令

| 命令 | 作用 |
|---|---|
| `npm run dev` | 启动本地开发服务器 |
| `npm run build` | 静态构建，产物在 `out/` |
| `npm run lint` | 运行 ESLint |
| `npm run typecheck` | 运行 TypeScript 类型检查 |
| `npm test` | 运行单元测试 |
| `npm run test:watch` | 监听模式运行测试 |

## 静态构建与部署

```bash
npm run build
```

构建产物在 `out/` 目录，是一组纯静态文件，可以托管到任何静态托管服务。

### Cloudflare Pages

| 设置项 | 值 |
|---|---|
| 框架预设 | None（无） |
| 构建命令 | `npm run build` |
| 构建输出目录 | `out` |
| Node.js 版本 | 22.12 或以上。当前构建镜像默认的版本已满足；如需指定，在仓库根目录加 `.node-version` 文件，或在后台设置环境变量 `NODE_VERSION` |

先用 Cloudflare Pages 的默认网址（`*.pages.dev`）验收，不要一上来就绑定正式域名。

## 页面

| 路径 | 内容 |
|---|---|
| `/` | 计算器（原型）、常见问题、来源说明 |
| `/how-it-works` | 算法、来源原文引用、适用边界 |
| `/about` | 这个站是什么、不是什么 |
| `/contact` | 联系方式（尚未配置） |
| `/privacy` | 隐私说明 |
| `/terms` | 使用条款 |
| `/disclaimer` | 医疗免责声明 |

## 目录结构

```
src/
  app/            页面（每个子目录一个路由）
  components/     计算器组件
  lib/            纯函数：换算与参考计算、筛查逻辑
tests/            单元测试
docs/             需求文档
```

## 原型与正式版的区别

原型阶段**故意不做**这些事，对应的需求条目通过验收后才启用：

- 结果位不显示真实数值（需求第 13 节的门槛尚未勾选）。
- 启用真实数值前，必须在主数字旁补上需求 5.3 要求的「紧邻、不可折叠」说明。
- 全站 `noindex`，没有正式域名、canonical 和 sitemap。
- 联系页没有邮箱。

## 上线前的配置待办

- [ ] 联系邮箱（`src/app/contact/page.tsx`）
- [ ] 正式域名，以及各页的 canonical 和 `sitemap`
- [ ] 把 `robots` 改为允许索引，并向 Google Search Console 提交
- [ ] 隐私页补充托管服务商的名称与隐私政策链接
- [ ] 条款、隐私、免责声明三页经过本人或法律人士审阅
- [ ] 生产数值验收通过后，启用真实结果和需求 5.3 的紧邻说明

## 测试

```bash
npm test
```

测试覆盖两部分纯函数：

- `src/lib/protein.ts`：磅与千克的精确换算、技术校验范围、参考水平的计算
- `src/lib/screening.ts`：五项筛查的组合逻辑

计算器组件的交互（校验提示、转介、占位结果、焦点管理）目前靠浏览器手动验证，还没有自动化测试。

## 关于仓库根目录

这个目录同时是一个 Obsidian 笔记夹。`.gitignore` 采用**白名单**方式：默认忽略一切，只放行项目文件。新增需要提交的顶层文件或目录时，要在 `.gitignore` 里加一行 `!/路径`，否则不会进入仓库。

## 许可与来源

内容来源是这篇开放获取综述（CC BY 4.0）：

Grosicki GJ, Dhurandhar NV, Unick JL, Arent SM, Thomas JG, Lofton H, Shepherd MC, Kiel J, Coleman C, Jonnalagadda SS. *Sculpting Success: The Importance of Diet and Physical Activity to Support Skeletal Muscle Health during Weight Loss with New Generation Anti-Obesity Medications.* Current Developments in Nutrition. 2024;8(11):104486. DOI [10.1016/j.cdnut.2024.104486](https://doi.org/10.1016/j.cdnut.2024.104486).

代码本身还没有选定开源许可证。
