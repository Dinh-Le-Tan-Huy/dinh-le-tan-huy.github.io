import { type CSSProperties } from 'react';
import { t } from '../../DesignSystem/token';
import { spacing } from '../../DesignSystem/Spacing';
import { radius } from '../../DesignSystem/Radius';

export const CardInfoStyle = {
    wrapper: {
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.none,
        width: '100%',
    } as CSSProperties,

    timelineItem: {
        display: 'flex',
        gap: spacing.md,
        position: 'relative',
    } as CSSProperties,

    timelineCol: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '28px',
        flexShrink: 0,
    } as CSSProperties,

    dot: {
        width: '9px',
        height: '9px',
        borderRadius: radius.circle,
        backgroundColor: t.ink,
        border: `2px solid ${t.rule}`,
        marginTop: '22px',
        flexShrink: 0,
        zIndex: 1,
    } as CSSProperties,

    line: {
        width: '1px',
        flex: 1,
        backgroundColor: t.rule,
        marginTop: '6px',
    } as CSSProperties,

    contentWrapper: {
        flex: 1,
    } as CSSProperties,

    card: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        textAlign: 'left',
        gap: '6px',
        paddingTop: spacing.md,
        paddingBottom: spacing.md,
        paddingLeft: '20px',
        paddingRight: '20px',
        borderRadius: radius.card,
        backgroundColor: t.paperSubtle,
        border: `1px solid ${t.rule}`,
        transition: 'border-color 0.2s ease',
    } as CSSProperties,

    yearBadge: {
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
        color: t.inkMid,
        letterSpacing: '0.04em',
        width: 'fit-content',
        marginBottom: spacing.xs,
        fontSize: '12px',
        fontWeight: 500,
        fontFamily: t.fontMono,
    } as CSSProperties,

    schoolTitle: {
        fontSize: 'clamp(14px, 1.8vw, 16px)',
        fontWeight: 600,
        margin: spacing.none,
        color: t.ink,
        fontFamily: t.fontSans,
    } as CSSProperties,

    degreeText: {
        color: t.inkMid,
        margin: spacing.none,
        fontSize: '13.5px',
        fontFamily: t.fontSans,
        lineHeight: 1.55,
    } as CSSProperties,
};
