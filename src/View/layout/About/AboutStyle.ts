import type { CSSProperties } from 'react';
import { t } from '../../DesignSystem/token';
import { spacing } from '../../DesignSystem/Spacing';
import { radius } from '../../DesignSystem/Radius';
import { typography } from '../../DesignSystem/Typography';

export const sectionBadge: CSSProperties = {
    display: 'block',
    color: t.inkMuted,
    fontSize: '13px',
    fontWeight: 500,
    letterSpacing: '0.02em',
    marginBottom: spacing.xs,
    fontFamily: t.fontSans,
};

export const sectionTitle: CSSProperties = {
    fontSize: 'clamp(24px, 3.2vw, 32px)',
    fontWeight: 600,
    color: t.ink,
    margin: spacing.none,
    letterSpacing: '-0.02em',
    lineHeight: 1.2,
    fontStyle: 'normal',
    fontFamily: t.fontSans,
};

export const sectionDivider: CSSProperties = {
    width: '100%',
    height: '1px',
    backgroundColor: t.rule,
    border: 'none',
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
};

export const styles = {
    mainSection: {
        minHeight: '100vh',
        backgroundColor: t.paper,
        color: t.ink,
        fontFamily: t.fontSans,
    } as CSSProperties,

    contentContainer: {
        width: '100%',
        maxWidth: t.containerMax,
        marginLeft: 'auto',
        marginRight: 'auto',
        paddingTop: 'clamp(112px, 12vw, 152px)',
        paddingLeft: 'clamp(20px, 5vw, 40px)',
        paddingRight: 'clamp(20px, 5vw, 40px)',
        paddingBottom: spacing.bottom,
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
    } as CSSProperties,

    headerContainer: {
        width: '100%',
        paddingBottom: spacing.xxxl,
        borderBottom: `1px solid ${t.rule}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        textAlign: 'left',
        gap: spacing.lg,
    } as CSSProperties,

    headerTitle: {
        fontSize: 'clamp(36px, 5.4vw, 54px)',
        fontWeight: 600,
        lineHeight: 1.08,
        letterSpacing: '-0.03em',
        margin: spacing.none,
        color: t.ink,
        fontStyle: 'normal',
        fontFamily: t.fontSans,
    } as CSSProperties,

    headerSpan: {
        color: t.inkMid,
    } as CSSProperties,

    headerText: {
        ...typography.body1,
        fontWeight: 400,
        fontSize: '17px',
        lineHeight: 1.65,
        maxWidth: '62ch',
        color: t.inkMid,
        margin: spacing.none,
    } as CSSProperties,

    contactBtn: (hovered: boolean): CSSProperties => ({
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: '12px',
        paddingBottom: '12px',
        paddingLeft: spacing.lg,
        paddingRight: spacing.lg,
        borderRadius: radius.pill,
        backgroundColor: hovered ? t.inkSoft : t.ink,
        color: t.paper,
        fontWeight: 500,
        fontSize: '14.5px',
        textDecoration: 'none',
        transition: 'background-color 0.2s ease, transform 0.15s ease',
        fontFamily: t.fontSans,
    }),

    sectionWrapper: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        marginTop: 'clamp(56px, 8vw, 84px)',
    } as CSSProperties,

    fullWidth: {
        width: '100%',
    } as CSSProperties,

    subSectionSpacer: {
        width: '100%',
        marginTop: spacing.xl,
    } as CSSProperties,

    gridContainer: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
        gap: spacing.lg,
        width: '100%',
    } as CSSProperties,

    gridContainer2Col: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
        gap: spacing.lg,
        width: '100%',
    } as CSSProperties,

    listContainer: {
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.lg,
        width: '100%',
    } as CSSProperties,

    experienceCardWrap: (isSelected: boolean): CSSProperties => ({
        width: '100%',
        borderRadius: radius.card,
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
        border: isSelected ? `1px solid ${t.accent}` : '1px solid transparent',
        boxShadow: isSelected ? t.shadow : 'none',
    }),

    // ── Certificates & Languages Timeline ────────────────────────────────────
    timelineList: {
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.none,
        width: '100%',
    } as CSSProperties,

    timelineRow: {
        display: 'flex',
        gap: spacing.md,
        position: 'relative',
    } as CSSProperties,

    timelineRail: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '28px',
        flexShrink: 0,
    } as CSSProperties,

    timelineDot: {
        width: '9px',
        height: '9px',
        borderRadius: radius.circle,
        backgroundColor: t.ink,
        border: `2px solid ${t.rule}`,
        marginTop: '22px',
        flexShrink: 0,
        zIndex: 1,
    } as CSSProperties,

    timelineLine: {
        width: '1px',
        flex: 1,
        backgroundColor: t.rule,
        marginTop: '6px',
    } as CSSProperties,

    timelineContent: (hasNext: boolean): CSSProperties => ({
        flex: 1,
        paddingBottom: hasNext ? spacing.xl : spacing.none,
    }),

    timelineCard: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '6px',
        paddingTop: spacing.md,
        paddingBottom: spacing.md,
        paddingLeft: '20px',
        paddingRight: '20px',
        borderRadius: radius.card,
        backgroundColor: t.paperSubtle,
        border: `1px solid ${t.rule}`,
    } as CSSProperties,

    timelineBadge: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        paddingTop: '2px',
        paddingBottom: '2px',
        paddingLeft: '10px',
        paddingRight: '10px',
        backgroundColor: t.paperCard,
        border: `1px solid ${t.rule}`,
        borderRadius: radius.pill,
        fontSize: '12px',
        fontWeight: 500,
        color: t.inkMid,
        width: 'fit-content',
        marginBottom: spacing.xs,
        fontFamily: t.fontMono,
    } as CSSProperties,

    timelineTitle: {
        fontSize: 'clamp(14px, 1.8vw, 16px)',
        fontWeight: 600,
        margin: spacing.none,
        color: t.ink,
        fontFamily: t.fontSans,
    } as CSSProperties,

    timelineBullets: {
        margin: spacing.none,
        marginTop: '6px',
        paddingLeft: '20px',
        color: t.inkMid,
        fontSize: '13.5px',
        lineHeight: 1.65,
        fontFamily: t.fontSans,
    } as CSSProperties,

    timelineBulletItem: {
        marginBottom: spacing.xs,
    } as CSSProperties,

    timelineLink: (hovered: boolean): CSSProperties => ({
        color: hovered ? t.ink : t.accent,
        textDecoration: 'none',
        borderBottom: `1px solid ${hovered ? t.ink : t.accentMid}`,
        transition: 'color 0.2s ease, border-color 0.2s ease',
    }),

    faqContainer: {
        width: '100%',
        maxWidth: '880px',
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.none,
    } as CSSProperties,
};
