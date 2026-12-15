import type { CSSProperties } from 'react';
import { spacing } from '../../DesignSystem/Spacing';
import { typography } from '../../DesignSystem/Typography';
import { t } from '../../DesignSystem/token';

export const styles = {
    footer: {
        backgroundColor: t.paperSubtle,
        borderTop: `1px solid ${t.rule}`,
        width: '100%',
    } as CSSProperties,

    inner: {
        maxWidth: t.containerMax,
        width: '100%',
        marginLeft: 'auto',
        marginRight: 'auto',
        paddingTop: spacing.xxl,
        paddingBottom: spacing.xl,
        paddingLeft: 'clamp(20px, 5vw, 40px)',
        paddingRight: 'clamp(20px, 5vw, 40px)',
        boxSizing: 'border-box',
    } as CSSProperties,

    topRow: (isMobile: boolean): CSSProperties => ({
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        justifyContent: isMobile ? 'flex-start' : 'space-between',
        alignItems: isMobile ? 'flex-start' : 'flex-end',
        flexWrap: 'wrap',
        rowGap: spacing.lg,
        columnGap: spacing.xl,
        paddingBottom: spacing.xl,
    }),

    brandGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.xs,
    } as CSSProperties,

    name: {
        fontFamily: t.fontSans,
        fontSize: 'clamp(22px, 3vw, 28px)',
        fontWeight: 600,
        fontStyle: 'normal',
        color: t.ink,
        margin: spacing.none,
        lineHeight: 1.15,
        letterSpacing: '-0.02em',
    } as CSSProperties,

    role: {
        ...typography.body2,
        fontWeight: 400,
        color: t.inkMid,
        margin: spacing.none,
    } as CSSProperties,

    linkList: (isMobile: boolean): CSSProperties => ({
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: isMobile ? 'flex-start' : 'flex-end',
        rowGap: spacing.sm,
        columnGap: spacing.lg,
        alignItems: 'center',
    }),

    link: (hovered: boolean): CSSProperties => ({
        ...typography.body2,
        color: hovered ? t.ink : t.inkMid,
        textDecoration: 'none',
        fontWeight: 500,
        transition: 'color 0.2s ease',
    }),

    divider: {
        border: 'none',
        borderTop: `1px solid ${t.rule}`,
        margin: spacing.none,
    } as CSSProperties,

    bottomRow: {
        paddingTop: spacing.lg,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: spacing.sm,
    } as CSSProperties,

    copyright: {
        ...typography.caption,
        fontWeight: 400,
        color: t.inkMuted,
        margin: spacing.none,
    } as CSSProperties,
};
