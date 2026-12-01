import Link from 'next/link';
import {
  Bot,
  Clock,
  Palette,
  Gamepad2,
  Blocks,
  Monitor,
  ArrowRight,
} from 'lucide-react';

const features = [
  {
    icon: Bot,
    title: 'CoreReply 对话核心',
    desc: '支持记忆槽位、mem0 架构 RAG、情绪状态演化与主动会话发起，内置 50+ 原生 Function Calling 工具。',
    href: '/docs/configuration/ai-chat/core-reply',
  },
  {
    icon: Clock,
    title: '动态定时与跨时区调度',
    desc: '基于用户所在城市自动换算时区推送问候；支持自然语言创建提醒与定时插件任务，并通过 SQLite 持久化存储。',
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
    title: 'ACG 与媒体工具集',
    desc: '涵盖 Steam 动态播报、明日方舟/米游社/绝区零签到、雀魂战绩查询、多平台视频解析及 Bangumi/JM/ASMR/Z-Library 检索。',
    href: '/docs/configuration/acg/bangumi',
  },
  {
    icon: Blocks,
    title: '双模式二次开发',
    desc: '同时提供高度解耦的 Framework 事件总线与轻量化 developTools 异步 SDK，兼顾完整插件生态与独立脚本开发。',
    href: '/docs/sdk',
  },
  {
    icon: Monitor,
    title: 'WebUI 管理控制台',
    desc: '内置基于 FastAPI 的轻量控制台，支持配置热编辑、插件启停控制、实时日志查看与权限管理。',
    href: '/docs/configuration/webui/intro',
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-14 md:py-20">
      <section className="flex flex-col items-center text-center">
        <img
          src="/eridanus.svg"
          alt="Eridanus Logo"
          className="mb-6 size-36 object-contain drop-shadow-md md:size-44"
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
            className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground transition hover:opacity-90"
          >
            快速部署
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/docs/configuration"
            className="inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-secondary px-5 py-2.5 text-sm font-medium text-fd-secondary-foreground transition hover:bg-fd-accent"
          >
            功能手册
          </Link>
          <Link
            href="/docs/sdk"
            className="inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-background px-5 py-2.5 text-sm font-medium text-fd-foreground transition hover:bg-fd-accent"
          >
            开发文档
          </Link>
        </div>
      </section>

      <section className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              href={item.href}
              className="group rounded-xl border border-fd-border bg-fd-card p-6 transition hover:border-fd-foreground/30 hover:bg-fd-accent/50"
            >
              <div className="mb-3 inline-flex size-10 items-center justify-center rounded-lg bg-fd-secondary text-fd-foreground">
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
    </main>
  );
}
