import Link from 'next/link';
import {
  Bot,
  Clock,
  Palette,
  Gamepad2,
  Blocks,
  Monitor,
  Smartphone,
  Terminal,
  ArrowRight,
} from 'lucide-react';

const features = [
  {
    icon: Bot,
    title: 'CoreReply 对话核心',
    desc: '支持记忆槽位、mem0 架构 RAG、情绪演化、PNG/TXT 角色卡切换、统一 Token 账本及 50+ 原生 Function Calling 工具。',
    href: '/docs/configuration/ai-chat/core-reply',
  },
  {
    icon: Monitor,
    title: 'WebUI Next 管理控制台',
    desc: '全新极简双主题控制台，集成 WebQQ、模型动态快切、人设卡仓库、隔离沙箱、批量 Mface、实时日志、可视化数据库及 CLI 工作台。',
    href: '/docs/configuration/webui/intro',
  },
  {
    icon: Terminal,
    title: 'CLI 交互终端助手 v2',
    desc: '零阻塞远程调度 Codex CLI / Claude CLI，支持双向审批、中途纠偏、引用续聊、trigger_llm 精简汇报合入 QQ 转发卡及隐私脱敏。',
    href: '/docs/configuration/ai-chat/cli-assistant',
  },
  {
    icon: Clock,
    title: '跨时区动态定时调度',
    desc: '基于城市自动换算时区及夏令时推送问候；支持自然语言创建多周期提醒，并可在 WebUI 定时计划面板分组分页批量管理。',
    href: '/docs/configuration/automation/dynamic-tasks',
  },
  {
    icon: Palette,
    title: '多引擎 AI 创作',
    desc: '集成 NovelAI、Stable Diffusion、ComfyUI、Gemini Nano-Banana、Qwen 生图、GPT-Image2 表情包及 Suno 音乐生成。',
    href: '/docs/configuration/ai-creation/comfyui',
  },
  {
    icon: Gamepad2,
    title: 'ACG / 媒体工具集',
    desc: '涵盖 Steam 动态播报、明日方舟/米游社/绝区零签到、雀魂战绩查询、多平台视频解析及 Bangumi/JM/ASMR/Z-Library 检索。',
    href: '/docs/configuration/acg/bangumi',
  },
  {
    icon: Smartphone,
    title: 'Android 移动控制台',
    desc: '基于 Jetpack Compose 重构，对齐 WebUI Next 全套能力（总览、WebQQ、CLI、配置中心），并保留全局悬浮球及离线屏幕 OCR。',
    href: '/docs/configuration/webui/android',
  },
  {
    icon: Blocks,
    title: 'OneBot v11 / Milky 双协议 & SDK',
    desc: '原生兼容 OneBot v11 及 Milky 协议端，提供高度解耦的 Framework 事件总线及轻量化 developTools 异步 SDK。',
    href: '/docs/sdk',
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-14 md:py-20">
      <section className="mx-auto flex max-w-3xl flex-col items-center py-6 text-center">
        <img
          src="/eridanus.svg"
          alt="Eridanus Logo"
          className="mb-6 size-32 object-contain drop-shadow-md md:size-40"
        />
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
          Eridanus
        </h1>
        <p className="mt-4 max-w-2xl text-base text-fd-muted-foreground md:text-lg">
          基于 OneBot v11 / Milky 协议的 Python 多模态 QQ 机器人框架
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/docs/getting-started"
            className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground shadow-sm transition hover:opacity-90"
          >
            快速部署
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/docs/configuration/webui/intro"
            className="inline-flex items-center gap-2 rounded-lg border border-fd-border/80 bg-fd-secondary/65 px-5 py-2.5 text-sm font-medium text-fd-secondary-foreground backdrop-blur-[2px] transition hover:bg-fd-accent/80"
          >
            WebUI Next
          </Link>
          <Link
            href="/docs/configuration/webui/android"
            className="inline-flex items-center gap-2 rounded-lg border border-fd-border/80 bg-fd-background/55 px-5 py-2.5 text-sm font-medium text-fd-foreground backdrop-blur-[2px] transition hover:bg-fd-accent/80"
          >
            Android 端
          </Link>
          <Link
            href="/docs/configuration"
            className="inline-flex items-center gap-2 rounded-lg border border-fd-border/80 bg-fd-background/55 px-5 py-2.5 text-sm font-medium text-fd-foreground backdrop-blur-[2px] transition hover:bg-fd-accent/80"
          >
            功能手册
          </Link>
          <Link
            href="/docs/sdk"
            className="inline-flex items-center gap-2 rounded-lg border border-fd-border/80 bg-fd-background/55 px-5 py-2.5 text-sm font-medium text-fd-foreground backdrop-blur-[2px] transition hover:bg-fd-accent/80"
          >
            开发文档
          </Link>
        </div>
      </section>

      <section className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.slice(0, 6).map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              href={item.href}
              className="group rounded-xl border border-fd-border/75 bg-fd-card/42 p-6 backdrop-blur-[2px] transition hover:border-fd-foreground/35 hover:bg-fd-card/65 dark:bg-fd-card/46 dark:hover:bg-fd-card/70"
            >
              <div className="mb-3 inline-flex size-10 items-center justify-center rounded-lg bg-fd-secondary/75 text-fd-foreground">
                <Icon className="size-5" />
              </div>
              <h2 className="text-base font-semibold text-fd-foreground">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">
                {item.desc}
              </p>
            </Link>
          );
        })}
      </section>

      {features.length > 6 && (
        <section className="mt-5 grid gap-5 md:grid-cols-2">
          {features.slice(6).map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col items-start justify-between gap-4 rounded-xl border border-fd-border/75 bg-fd-card/42 p-6 backdrop-blur-[2px] transition hover:border-fd-foreground/35 hover:bg-fd-card/65 sm:flex-row sm:items-center dark:bg-fd-card/46 dark:hover:bg-fd-card/70"
              >
                <div className="flex items-start gap-4">
                  <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-fd-secondary/75 text-fd-foreground">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-fd-foreground">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-fd-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <ArrowRight className="size-4 shrink-0 text-fd-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-fd-foreground" />
              </Link>
            );
          })}
        </section>
      )}
    </main>
  );
}
