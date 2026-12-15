import type { CSSProperties } from 'react';
import { t } from '../../DesignSystem/token';
import { spacing } from '../../DesignSystem/Spacing';
import { radius } from '../../DesignSystem/Radius';
import { typography } from '../../DesignSystem/Typography';

export const styles = {
    page: {
        width: '100%',
        maxWidth: t.containerMax,
        marginLeft: 'auto',
        marginRight: 'auto',
        paddingTop: 'clamp(112px, 12vw, 152px)',
        paddingLeft: 'clamp(20px, 5vw, 40px)',
        paddingRight: 'clamp(20px, 5vw, 40px)',
        paddingBottom: spacing.bottom,
        color: t.ink,
        fontFamily: t.fontSans,
        boxSizing: 'border-box',
    } as CSSProperties,

    // ── Hero ──────────────────────────────────────────────────────────────────
    hero: {
        paddingBottom: spacing.xxxl,
        borderBottom: `1px solid ${t.rule}`,
    } as CSSProperties,

    eyebrow: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: spacing.sm,
        margin: spacing.none,
        marginBottom: spacing.lg,
        fontSize: '14px',
        fontWeight: 500,
        color: t.inkMid,
        fontFamily: t.fontSans,
    } as CSSProperties,

    liveDot: {
        width: '8px',
        height: '8px',
        borderRadius: radius.circle,
        backgroundColor: t.success,
        flexShrink: 0,
    } as CSSProperties,

    heroTitle: {
        margin: spacing.none,
        fontFamily: t.fontSans,
        fontSize: 'clamp(36px, 5.4vw, 56px)',
        fontWeight: 600,
        fontStyle: 'normal',
        lineHeight: 1.08,
        letterSpacing: '-0.03em',
        color: t.ink,
        maxWidth: '22ch',
        overflowWrap: 'anywhere',
        minWidth: 0,
    } as CSSProperties,

    headlineLead: {
        color: t.ink,
    } as CSSProperties,

    headlineMuted: {
        color: t.inkMid,
    } as CSSProperties,

    summary: {
        ...typography.body1,
        fontWeight: 400,
        fontSize: '17px',
        lineHeight: 1.65,
        color: t.inkMid,
        maxWidth: '58ch',
        margin: spacing.none,
        marginTop: spacing.lg,
    } as CSSProperties,

    heroCtas: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: spacing.md,
        marginTop: spacing.xl,
    } as CSSProperties,

    primaryBtn: (hovered: boolean): CSSProperties => ({
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.sm,
        paddingTop: '12px',
        paddingBottom: '12px',
        paddingLeft: spacing.lg,
        paddingRight: spacing.lg,
        borderRadius: radius.pill,
        backgroundColor: hovered ? t.inkSoft : t.ink,
        color: t.paper,
        fontSize: '14.5px',
        fontWeight: 500,
        fontFamily: t.fontSans,
        textDecoration: 'none',
        transition: 'background-color 0.2s ease, transform 0.15s ease',
    }),

    secondaryBtn: (hovered: boolean): CSSProperties => ({
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.sm,
        paddingTop: '12px',
        paddingBottom: '12px',
        paddingLeft: spacing.lg,
        paddingRight: spacing.lg,
        borderRadius: radius.pill,
        backgroundColor: hovered ? t.paperHover : t.paperSubtle,
        border: `1px solid ${t.rule}`,
        color: t.ink,
        fontSize: '14.5px',
        fontWeight: 500,
        fontFamily: t.fontSans,
        textDecoration: 'none',
        transition: 'background-color 0.2s ease',
    }),

    // ── Shared Section ────────────────────────────────────────────────────────
    section: {
        marginTop: 'clamp(56px, 8vw, 88px)',
    } as CSSProperties,

    sectionHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        flexWrap: 'wrap',
        rowGap: spacing.sm,
        columnGap: spacing.md,
        marginBottom: spacing.xl,
    } as CSSProperties,

    sectionTitle: {
        margin: spacing.none,
        fontFamily: t.fontSans,
        fontSize: 'clamp(24px, 3vw, 32px)',
        fontWeight: 600,
        fontStyle: 'normal',
        lineHeight: 1.2,
        letterSpacing: '-0.02em',
        color: t.ink,
    } as CSSProperties,

    sectionSubtitle: {
        margin: spacing.none,
        marginTop: spacing.xs,
        fontSize: '15px',
        lineHeight: 1.55,
        color: t.inkMid,
    } as CSSProperties,

    sectionLink: (hovered: boolean): CSSProperties => ({
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '14.5px',
        fontWeight: 500,
        color: hovered ? t.ink : t.accent,
        textDecoration: 'none',
        transition: 'color 0.2s ease',
        whiteSpace: 'nowrap',
    }),

    // ── Featured Work ─────────────────────────────────────────────────────────
    grid3: (isMobile: boolean): CSSProperties => ({
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, minmax(0, 1fr))',
        gap: spacing.lg,
        width: '100%',
    }),

    featuredCard: (hovered: boolean): CSSProperties => ({
        display: 'flex',
        flexDirection: 'column',
        borderRadius: radius.section,
        backgroundColor: hovered ? t.paperHover : t.paperSubtle,
        border: `1px solid ${hovered ? t.inkMuted : t.rule}`,
        overflow: 'hidden',
        textDecoration: 'none',
        color: 'inherit',
        transition: 'background-color 0.22s ease, border-color 0.22s ease, transform 0.22s ease',
        transform: hovered ? 'translateY(-2px)' : 'none',
        minWidth: 0,
    }),

    featuredMedia: {
        width: '100%',
        aspectRatio: '16 / 10',
        backgroundColor: t.paperCard,
        borderBottom: `1px solid ${t.rule}`,
        overflow: 'hidden',
    } as CSSProperties,

    featuredImg: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'top center',
        display: 'block',
    } as CSSProperties,

    featuredBody: {
        padding: spacing.lg,
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        justifyContent: 'space-between',
        gap: spacing.md,
    } as CSSProperties,

    featuredName: {
        margin: spacing.none,
        fontSize: '17px',
        fontWeight: 600,
        lineHeight: 1.3,
        color: t.ink,
    } as CSSProperties,

    featuredRole: {
        margin: spacing.none,
        marginTop: spacing.xs,
        fontSize: '13.5px',
        lineHeight: 1.5,
        color: t.inkMid,
    } as CSSProperties,

    featuredFooter: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: spacing.sm,
        paddingTop: spacing.sm,
        borderTop: `1px solid ${t.rule}`,
    } as CSSProperties,

    featuredDomain: {
        fontFamily: t.fontMono,
        fontSize: '12px',
        color: t.inkMuted,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
    } as CSSProperties,

    featuredArrow: (hovered: boolean): CSSProperties => ({
        fontSize: '14px',
        color: hovered ? t.accent : t.inkMid,
        transition: 'color 0.2s ease, transform 0.2s ease',
        transform: hovered ? 'translate(2px, -2px)' : 'none',
        flexShrink: 0,
    }),

    // ── Capabilities ──────────────────────────────────────────────────────────
    capabilityTile: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: spacing.lg,
        padding: spacing.xl,
        borderRadius: radius.section,
        backgroundColor: t.paperSubtle,
        border: `1px solid ${t.rule}`,
        minWidth: 0,
    } as CSSProperties,

    capabilityTitle: {
        margin: spacing.none,
        fontSize: '19px',
        fontWeight: 600,
        color: t.ink,
        letterSpacing: '-0.015em',
    } as CSSProperties,

    capabilityDesc: {
        margin: spacing.none,
        marginTop: spacing.sm,
        fontSize: '14.5px',
        lineHeight: 1.65,
        color: t.inkMid,
    } as CSSProperties,

    capabilityStack: {
        margin: spacing.none,
        paddingTop: spacing.md,
        borderTop: `1px solid ${t.rule}`,
        fontFamily: t.fontMono,
        fontSize: '12px',
        lineHeight: 1.5,
        color: t.inkMuted,
    } as CSSProperties,

    // ── Closing CTA ───────────────────────────────────────────────────────────
    closingBox: (isMobile: boolean): CSSProperties => ({
        marginTop: 'clamp(56px, 8vw, 88px)',
        paddingTop: isMobile ? spacing.xl : spacing.xxl,
        paddingBottom: isMobile ? spacing.xl : spacing.xxl,
        paddingLeft: isMobile ? spacing.lg : spacing.xxl,
        paddingRight: isMobile ? spacing.lg : spacing.xxl,
        borderRadius: radius.section,
        backgroundColor: t.paperSubtle,
        border: `1px solid ${t.rule}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: spacing.md,
    }),

    closingTitle: {
        margin: spacing.none,
        fontSize: 'clamp(24px, 3.2vw, 32px)',
        fontWeight: 600,
        fontStyle: 'normal',
        lineHeight: 1.2,
        letterSpacing: '-0.02em',
        color: t.ink,
    } as CSSProperties,

    closingSubtitle: {
        margin: spacing.none,
        fontSize: '16px',
        lineHeight: 1.6,
        color: t.inkMid,
        maxWidth: '52ch',
    } as CSSProperties,

    closingActions: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: spacing.lg,
        marginTop: spacing.sm,
    } as CSSProperties,

    textLink: (hovered: boolean): CSSProperties => ({
        fontSize: '14.5px',
        fontWeight: 500,
        color: hovered ? t.ink : t.inkMid,
        textDecoration: 'none',
        transition: 'color 0.2s ease',
    }),
};
