import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2 font-semibold">
          <img src="/eridanus.svg" alt="Eridanus" className="size-6" />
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
