Newcomer Classroom Platform – Project Spec (project.md)

面向澳洲新移民课程，用于老师发布课程视频、作业、排课；学生登录后观看视频、下载作业并和老师互动。
前后端分离、使用 Nx 作为 monorepo 管理，后端基于 Supabase（Auth + DB + Storage + Realtime），基础设施用 Terraform 管理。

⸻

0. 目标 & 范围（MVP）

产品目标（MVP）：
	1.	用户登录注册（学生 & 老师，角色可区分）
	2.	教师：
	•	上传课程视频（通过 Supabase Storage）
	•	为视频配置课程信息（标题、描述、语言级别、标签）
	•	在视频下发布作业（assignment），上传文件/说明
	•	管理课表：拖拽式周视图排课（例如一周时间格子，拖动课程到时间段里）
	3.	学生：
	•	登录后可以看到自己有权限的课程列表
	•	点击课程 → 播放视频
	•	视频下方可根据角色（teacher / student）展示不同 UI：
	•	学生：提问/留言
	•	老师：回答、置顶、关闭评论等
	•	在课程详情页下载老师布置的作业文件（Assignment 附件）
	4.	基础管理：
	•	角色识别：通过 Supabase Profile 中的角色字段决定 UI 和权限
	•	简单的课程–学生关联（enrolment），避免所有人看到所有内容（后续可扩展）

不在 MVP 范围（可以作为未来增强）：
	•	作业在线提交 & 批改流水线
	•	多租户（多个机构使用同一平台）
	•	完整的支付系统
	•	非视频类型的课程（纯文字、测验等）

⸻

1. 技术栈总览

1.1 Monorepo & 工具
	•	Repo 类型：Nx monorepo
	•	语言：TypeScript（前端 + 任意 Node 辅助脚本）
	•	包管理：pnpm（或 npm/yarn，建议 pnpm）
	•	Lint/格式化：ESLint + Prettier
	•	测试：Jest / Vitest（可以后补）

1.2 前端
	•	框架：Next.js（App Router）+ React + TypeScript
	•	UI：
	•	Tailwind CSS
	•	可选组件库：shadcn/ui 或 MUI（二选一即可）
	•	状态管理：
	•	React Query / TanStack Query（处理 Supabase 请求）
	•	轻量级全局 state 如 Zustand（保存当前 user profile、role 等）
	•	视频播放：HTML5 video 或简单播放器组件（Supabase Storage 提供源）

1.3 后端 / 数据
	•	Supabase 云服务：
	•	Auth（email/password, magic link）
	•	Postgres Database
	•	Storage（视频 & 作业附件）
	•	Realtime（评论/互动）
	•	Edge Functions（如需特殊逻辑）
	•	应用逻辑大部分通过：
	•	前端 Next.js + Supabase JS Client 实现
	•	数据建模 + RLS Policy 在 Supabase 中完成
	•	如有必要，通过 Edge Functions 构建安全的后端入口（例如批量排课、批量导入）

1.4 基础设施（Infra）
	•	Terraform 管理：
	•	Supabase 项目相关配置（如果使用官方 provider；否则作为“外部服务”由手动配置）
	•	环境变量、Secrets（可以集成到 CI/CD）
	•	后续可拓展：
	•	Cloudflare / Vercel / Netlify 或 AWS S3 + CloudFront 用于前端部署
	•	监控与日志（仅预留结构）

⸻

2. Monorepo 结构设计（Nx）

immigrant-classroom/
├─ apps/
│  ├─ web/                     # Next.js 前端应用（老师+学生统一入口，按角色渲染）
│  └─ docs/                    # （可选）文档站，比如课程说明、帮助页面
│
├─ packages/
│  ├─ ui/                      # 共享 UI 组件库（按钮、布局、表单、视频卡片）
│  ├─ supabase-client/         # 封装 Supabase JS Client & Auth hooks
│  ├─ domain-model/            # TS 类型定义（Course, Lesson, Assignment, Schedule...）
│  ├─ scheduling/              # 排课相关前端逻辑（拖拽、时间网格计算）
│  └─ utils/                   # 通用工具函数（日期处理、权限判断等）
│
├─ infra/
│  └─ terraform/
│      ├─ modules/
│      │   ├─ supabase/        # 管理 supabase 项目（如适用）
│      │   ├─ web-hosting/     # 前端部署（如 S3/CloudFront 或 Vercel 配置信息）
│      │   └─ networking/      # 域名、DNS 等（可选）
│      ├─ envs/
│      │   ├─ dev/
│      │   │   └─ main.tf
│      │   └─ prod/
│      │       └─ main.tf
│      └─ README.md
│
├─ supabase/
│  ├─ migrations/              # SQL schema & migration 脚本（同步给 Supabase）
│  ├─ seed/                    # 初始数据（测试课程/用户）
│  └─ functions/               # Supabase Edge Functions（如需要）
│
├─ tools/                      # Nx 自定义 generators、scripts
├─ package.json
├─ nx.json
├─ tsconfig.base.json
├─ .editorconfig
└─ .prettierrc

说明：
	•	apps/web 是唯一主要应用，根据用户角色展示不同 UI。
	•	packages/ 用于拆分通用逻辑，以减少重复、方便扩展。
	•	supabase/ 目录是和后端（DB/schema/functions）的绑定点。
	•	infra/terraform/ 是环境级别的基础设施配置。

⸻

3. 领域建模（Domain Model 草图）

3.1 用户和角色
	•	auth.users（Supabase 默认）
	•	profiles（扩展表）
	•	id (uuid, PK, references auth.users.id)
	•	full_name
	•	role ('teacher' | 'student' | 'admin')
	•	language_level (optional, e.g. 'beginner' | 'intermediate' | 'advanced')
	•	created_at
	•	updated_at

3.2 课程 & 视频
	•	courses
	•	id (uuid)
	•	title
	•	description
	•	teacher_id (references profiles.id)
	•	level (同 language_level)
	•	is_active (boolean)
	•	created_at, updated_at
	•	lessons（每个课程里的一个“视频课节”）
	•	id (uuid)
	•	course_id (references courses.id)
	•	title
	•	description
	•	video_storage_path (string; Supabase Storage 路径)
	•	order_index (int)
	•	created_at, updated_at

3.3 作业（Assignments）
	•	assignments
	•	id (uuid)
	•	lesson_id (references lessons.id)
	•	title
	•	instructions (text)
	•	attachment_path (string; 作业文件存储路径，可为空)
	•	due_date (timestamp, optional)
	•	created_at, updated_at

MVP 不做提交/批改，只做“老师上传 & 学生下载”。

3.4 学生选课 / 关联
	•	enrolments
	•	id (uuid)
	•	course_id (references courses.id)
	•	student_id (references profiles.id)
	•	enrolled_at

简单策略：
	•	老师可以查看所有选课学生
	•	学生仅能访问自己选的课程

3.5 互动/评论（视频下方）
	•	lesson_comments
	•	id (uuid)
	•	lesson_id (references lessons.id)
	•	author_id (references profiles.id)
	•	content (text)
	•	created_at
	•	is_pinned (boolean, default false)
	•	is_archived (boolean, default false)

可使用 Supabase Realtime 监听 lesson_comments 表，实现评论的实时刷新。

3.6 排课（Timetable）

抽象为“课程在某个时间段在某个虚拟教室开课”：
	•	class_sessions
	•	id (uuid)
	•	course_id (references courses.id)
	•	lesson_id (optional, references lessons.id)
	•	start_time (timestamp with time zone)
	•	end_time (timestamp with time zone)
	•	teacher_id (references profiles.id)
	•	location (string, optional, e.g. online, Zoom link, 或教室号)
	•	created_at, updated_at

前端排课界面：
	•	周视图（星期 × 时间轴）
	•	支持拖拽 class_sessions 块来改变 start_time / end_time
	•	可以通过模态框/侧边栏编辑 session 详情

⸻

4. 用户故事（MVP）

4.1 认证 & 角色
	•	作为学生，我可以注册/登录账号，并在登录后看到“学生首页”。
	•	作为老师，我可以登录账号，并在登录后看到“教师控制台”。
	•	登录之后系统自动识别我的角色（基于 profiles.role）并展示不同导航菜单。

4.2 课程 & 视频
	•	老师：
	•	创建课程（课程名称、描述、难度等级）。
	•	为课程添加多个课节（Lesson），每个课节上传一个视频文件（通过 Supabase Storage）。
	•	在课节列表中调整课节顺序。
	•	学生：
	•	看到自己已选课程列表。
	•	点击课程 → 看到课节列表 → 点击特定课节 → 播放视频 + 查看作业 + 评论区。

4.3 作业
	•	老师：
	•	在课节详情页创建作业（标题、说明、截止时间、上传附件）。
	•	更新或删除作业。
	•	学生：
	•	在某个课节下，看到作业列表，点击后可以下载附件。

4.4 评论 & 互动
	•	学生：
	•	在视频下方文本框中写问题/留言并发送。
	•	老师：
	•	在评论区回复学生的问题。
	•	可以把某条评论标记为置顶（is_pinned = true）。

（未来可扩展为 threaded comments 或 Q&A）

4.5 排课（Timetable）
	•	老师：
	•	打开“课表管理”页面，看到一周的视图（时间 × 周几）。
	•	可以从课程/lesson 列表拖拽到时间表，创建新的 class_session。
	•	可以拖动已存在的 class_session 来修改时间段。
	•	支持点击某个 class_session 打开弹窗编辑（课程、标题、备注等）。
	•	学生：
	•	在“我的课表”视图中查看自己已选课程的所有 class_session（read-only）。

⸻

5. 前端应用结构（apps/web）

5.1 路由习惯（Next.js App Router 示例）

/app
  ├─ (public)/
  │   ├─ login/
  │   └─ register/
  ├─ (protected)/
  │   ├─ dashboard/
  │   │   ├─ page.tsx       # 根据当前角色跳转到 teacher/student 子页面
  │   ├─ teacher/
  │   │   ├─ courses/
  │   │   ├─ timetable/
  │   │   └─ lessons/[id]/  # 课节编辑
  │   └─ student/
  │       ├─ courses/
  │       └─ lessons/[id]/
  └─ layout.tsx

	•	使用 middleware / layout.tsx 来保护 (protected) 路由（检查 Supabase session）
	•	通过 shared supabase-client 包里的 useSupabase / useSession Hook 获取用户信息

5.2 组件拆分建议（packages/ui）
	•	VideoPlayer
	•	LessonCard
	•	CourseList
	•	AssignmentList
	•	CommentList + CommentInput
	•	TimetableGrid（排课主视图）
	•	通用的 PageLayout / Navbar / Sidebar

⸻

6. Supabase 集成（packages/supabase-client）

目标：前端使用统一封装而不是到处 new SupabaseClient。
	•	packages/supabase-client/src/client.ts
	•	导出一个 createBrowserClient() 与 createServerClient() (根据环境区分)
	•	packages/supabase-client/src/hooks/useAuth.ts
	•	useSession()、useProfile()、useRole() 等
	•	packages/supabase-client/src/repositories/*
	•	比如 coursesRepo.ts, lessonsRepo.ts, assignmentsRepo.ts, timetableRepo.ts
	•	每个 Repo 对应一组 CRUD 函数，隐藏具体 SQL / RPC / Edge Function 调用细节

这样以后要换后端或者移动到自己的 Node API，也只需要修改 repository 层。

⸻

7. Terraform & Infra（infra/terraform）

7.1 目标
	•	使用 Terraform 描述：
	•	不同环境（dev/prod）的基础配置（比如域名、CDN、环境变量）
	•	如果适用，使用 Supabase Terraform Provider 管理：
	•	项目 key / secret
	•	Storage bucket 配置（例如公开/私有）
	•	环境变量注入到前端 hosting 平台

第一版可以只写骨架，实际 API Key 仍然手动配置；重点是结构准备好，后续容易扩展。

7.2 目录约定

infra/terraform/
  modules/
    supabase/
      main.tf        # 占位，声明 provider & 基础资源
      variables.tf
      outputs.tf
    web-hosting/
      main.tf        # 比如 Vercel / Cloudflare Pages / S3+CloudFront
  envs/
    dev/
      main.tf        # 调用 modules.supabase & modules.web-hosting
    prod/
      main.tf

	•	为 web 应用暴露必要的环境变量：
	•	NEXT_PUBLIC_SUPABASE_URL
	•	NEXT_PUBLIC_SUPABASE_ANON_KEY
	•	Terraform 可输出这些变量供 CI/CD 使用。

⸻

8. Nx 工作流

8.1 初始化（供执行者参考）

示例命令，仅供实现时参考，实际可调整。

# 1. 创建 Nx workspace（React + TS）
npx create-nx-workspace@latest immigrant-classroom \
  --preset=react-monorepo \
  --packageManager=pnpm

# 2. 添加 Next.js app
nx g @nx/next:app web

# 3. 创建共享包
nx g @nx/js:lib ui
nx g @nx/js:lib supabase-client
nx g @nx/js:lib domain-model
nx g @nx/js:lib scheduling
nx g @nx/js:lib utils

8.2 典型命令

# 启动前端
nx serve web

# 检查受影响项目
nx affected:graph

# 运行测试
nx test web


⸻

9. 实现路线（推荐顺序）
	1.	搭建基础结构
	•	初始化 Nx workspace
	•	创建 apps/web 和核心 packages
	•	配置 TS path alias，ESLint，Prettier
	2.	接入 Supabase
	•	手动创建 Supabase 项目
	•	配置 Storage bucket（video, assignments）
	•	创建基础表：profiles, courses, lessons
	•	在 packages/supabase-client 中封装 Supabase client
	3.	Auth & Profile
	•	在前端实现登录/注册页面
	•	登录后拉取 profile，设置 role
	•	基于 role 渲染不同 dashboard
	4.	课程 & 视频上传
	•	老师侧的课程管理页面
	•	Lesson 创建 + 上传视频到 Supabase Storage
	•	学生侧课程列表 + 视频播放页
	5.	作业模块
	•	老师创建 assignment + 上传附件
	•	学生在 Lesson 页面看到作业列表并下载
	6.	评论/互动
	•	创建 lesson_comments 表 + Realtime 订阅
	•	前端评论组件（列表 + 输入框）
	•	简单的权限控制（自己删除自己的评论 / 老师置顶）
	7.	课表（Timetable）
	•	DB 表 class_sessions
	•	前端 TimetableGrid 基本实现（不用太漂亮，先可用）
	•	老师侧支持拖拽创建/调整 session
	•	学生侧只读查看
	8.	Terraform 骨架
	•	创建 infra/terraform 基础结构
	•	定义 dev/prod 环境占位配置
	•	如果时间允许，接入 Supabase provider 或部署平台。

⸻

10. 可配置项 & 未来扩展
	•	多语言支持（英文 + 中文界面）
	•	不同课程分类（法律/金融/日常生活等）
	•	作业提交 & 批改（文件上传、评分、反馈）
	•	小测验 / 问卷（MCQ）
	•	通知系统（email/短信/站内消息）

⸻

备注给“执行的 AI（Codex/其他模型）：
	•	请严格遵守本 project.md 定义的目录结构和命名，除非另有指示。
	•	优先实现 MVP 功能，并在每个阶段保证代码可运行、类型检查通过。
	•	所有 Supabase 访问逻辑集中在 packages/supabase-client 中，前端页面只调用该层的函数。
	•	排课模块请尽量保证 API 简洁，例如 createSession, moveSession, deleteSession 这样的函数。

如果你想，我可以下一步帮你把 Supabase 数据表的 SQL + RLS policy 初版 也写出来，放进 supabase/migrations 模板里。