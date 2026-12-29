import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    githubUrl: 'https://github.com/AOrbitron/Eridanus',
    nav: {
      title: (
        <span className="flex items-center gap-2 font-semibold">
          <span className="inline-flex size-6 shrink-0 items-center justify-center">
            <img
              src="/brand/eridanus-starwing-light.svg"
              alt="Eridanus"
              className="size-6 dark:hidden"
            />
            <img
              src="/brand/eridanus-starwing-dark.svg"
              alt="Eridanus"
              className="hidden size-6 dark:block"
            />
          </span>
          <span>Eridanus</span>
        </span>
      ),
    },
    links: [
      {
        text: '新手部署',
        url: '/docs/getting-started',
        active: 'nested-url',
      },
      {
        text: '功能手册',
        url: '/docs/configuration',
        active: 'nested-url',
      },
      {
        text: 'SDK 开发',
        url: '/docs/sdk',
        active: 'nested-url',
      },
      {
        text: '框架架构',
        url: '/docs/framework',
        active: 'nested-url',
      },
      {
        text: '常见问题',
        url: '/docs/issues',
        active: 'nested-url',
      },
    ],
  };
}
