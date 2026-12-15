export const themeTokens = {
    paper: 'oklch(98.2% 0.004 80)',
    paperSubtle: 'oklch(95.4% 0.006 80)',
    paperHover: 'oklch(92.8% 0.008 80)',
    paperCard: 'oklch(100% 0 0)',
    paperTrans: 'oklch(98.2% 0.004 80 / 0.84)',

    ink: 'oklch(20% 0.006 80)',
    inkSoft: 'oklch(32% 0.006 80)',
    inkMid: 'oklch(48% 0.007 80)',
    inkMuted: 'oklch(62% 0.007 80)',

    accent: 'oklch(49% 0.19 262)',
    accentLight: 'oklch(49% 0.19 262 / 0.08)',
    accentMid: 'oklch(49% 0.19 262 / 0.22)',

    success: 'oklch(55% 0.15 152)',
    danger: 'oklch(58% 0.20 25)',
    dangerLight: 'oklch(58% 0.20 25 / 0.08)',

    rule: 'oklch(90.5% 0.008 80)',
    shadow: '0 4px 20px oklch(20% 0.006 80 / 0.05)',
    shadowLg: '0 16px 40px oklch(20% 0.006 80 / 0.08)',

    fontSans: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    fontMono: "ui-monospace, 'Cascadia Code', Consolas, monospace",
    containerMax: '1040px',
} as const;

export const t = themeTokens;
