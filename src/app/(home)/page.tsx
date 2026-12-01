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
    desc: '带记忆槽位、mem0 架构 RAG、情绪变化和主动搭话，再配上 50 多个内置 Function Calling 工具，聊起来不像人机。',
    href: '/docs/configuration/ai-chat/core-reply',
  },
  {
    icon: Clock,
    title: '定时任务与跨时区问候',
    desc: '能按用户所在城市换算时区发早晚安，也能用自然语言定闹钟、定时跑插件，任务存在 SQLite 里重启不丢。',
    href: '/docs/configuration/automation/dynamic-tasks',
  },
  {
    icon: Palette,
    title: 'AI 画图与音乐生成',
    desc: '接好了 NovelAI、Stable Diffusion、ComfyUI、Gemini Nano-Banana、Qwen 生图、GPT-Image2 表情包还有 Suno 写歌。',
    href: '/docs/configuration/ai-creation/comfyui',
  },
  {
    icon: Gamepad2,
    title: 'ACG 与实用工具箱',
    desc: 'Steam 好友动态播报、方舟/米游社/绝区零签到、雀魂战绩、多平台视频解析、Bangumi/JM/ASMR/Z-Lib 检索全都有。',
    href: '/docs/configuration/acg/bangumi',
  },
  {
    icon: Blocks,
    title: '双模式二次开发',
    desc: '既能直接往 Framework 里塞完整插件，也能只拿轻量的 developTools SDK 写几行异步脚本跑 OneBot v11。',
    href: '/docs/sdk',
  },
  {
    icon: Monitor,
    title: '开箱即用 WebUI 后台',
    desc: '自带 FastAPI 驱动的网页控制台，改配置、开关插件、看实时日志、管权限直接在浏览器里点一点就行。',
    href: '/docs/configuration/webui/intro',
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-16 md:py-24">
      <section className="flex flex-col items-center text-center">
        <div className="mb-6 flex size-24 items-center justify-center rounded-2xl border border-fd-border bg-fd-card p-4 shadow-sm">
          <img src="/eridanus.svg" alt="Eridanus Logo" className="size-16" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
          Eridanus
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-fd-muted-foreground md:text-xl">
          基于 OneBot v11 / Milky 协议的 Python QQ 机器人框架。
          <br className="hidden sm:inline" />
          能聊、能画、能查番、能签到，开箱即用也能自己魔改。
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
            功能怎么用
          </Link>
          <Link
            href="/docs/sdk"
            className="inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-background px-5 py-2.5 text-sm font-medium text-fd-foreground transition hover:bg-fd-accent"
          >
            开发文档
          </Link>
        </div>
      </section>

      <section className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              href={item.href}
              className="group rounded-xl border border-fd-border bg-fd-card p-6 transition hover:border-fd-primary/40 hover:bg-fd-accent/40"
            >
              <div className="mb-3 inline-flex size-10 items-center justify-center rounded-lg bg-fd-primary/10 text-fd-primary">
                <Icon className="size-5" />
              </div>
              <h2 className="text-base font-semibold text-fd-foreground group-hover:text-fd-primary">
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
