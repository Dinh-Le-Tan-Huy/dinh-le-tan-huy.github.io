import { type CSSProperties } from 'react';
import { t } from '../../DesignSystem/token';
import { spacing } from '../../DesignSystem/Spacing';
import { radius } from '../../DesignSystem/Radius';

export const styles = {
    container: {
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        rowGap: spacing.lg,
        columnGap: 'clamp(20px, 3vw, 48px)',
        alignItems: 'flex-start',
        padding: spacing.lg,
        marginTop: spacing.none,
        borderRadius: radius.card,
        backgroundColor: t.paperCard,
        border: `1px solid ${t.rule}`,
        boxShadow: t.shadow,
        transition: 'box-shadow 0.2s ease, transform 0.2s ease',
        position: 'relative',
        overflow: 'hidden',
    } as CSSProperties,

    leftColumn: {
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.sm,
        flex: '0 0 220px',
        minWidth: '160px',
    } as CSSProperties,

    title: {
        fontSize: 'clamp(16px, 2vw, 18px)',
        fontWeight: 600,
        color: t.ink,
        margin: spacing.none,
        letterSpacing: '-0.015em',
        fontFamily: t.fontSans,
    } as CSSProperties,

    description: {
        fontSize: '13px',
        fontWeight: 500,
        color: t.inkMid,
        margin: spacing.none,
        lineHeight: 1.5,
        fontFamily: t.fontSans,
    } as CSSProperties,

    time: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '12px',
        fontWeight: 500,
        color: t.inkMid,
        margin: spacing.none,
        paddingTop: spacing.xs,
        paddingBottom: spacing.xs,
        paddingLeft: '10px',
        paddingRight: '10px',
        borderRadius: radius.pill,
        backgroundColor: t.paperSubtle,
        border: `1px solid ${t.rule}`,
        width: 'fit-content',
        fontFamily: t.fontMono,
    } as CSSProperties,

    rightColumn: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        flex: 2.5,
        textAlign: 'left',
        minWidth: '240px',
    } as CSSProperties,

    responsibilityItem: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
        fontSize: '14px',
        fontWeight: 400,
        color: t.inkMid,
        margin: spacing.none,
        lineHeight: 1.65,
    } as CSSProperties,

    responsibilityDot: {
        width: '5px',
        height: '5px',
        borderRadius: radius.circle,
        backgroundColor: t.inkMuted,
        flexShrink: 0,
        marginTop: '9px',
    } as CSSProperties,

    // ── Note Variant ──────────────────────────────────────────────────────────
    noteContainer: {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: t.paperSubtle,
        paddingTop: spacing.lg,
        paddingBottom: spacing.lg,
        paddingLeft: spacing.lg,
        paddingRight: spacing.lg,
        marginTop: spacing.none,
        borderRadius: radius.card,
        border: `1px solid ${t.rule}`,
        width: '100%',
        transition: 'border-color 0.2s ease, background-color 0.2s ease',
        overflow: 'hidden',
    } as CSSProperties,

    noteTopRightIcon: {
        position: 'absolute',
        top: '14px',
        right: '14px',
        opacity: 0.35,
    } as CSSProperties,

    noteLeftColumn: {
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.xs,
        width: '100%',
        marginBottom: spacing.md,
        paddingBottom: '12px',
        borderBottom: `1px solid ${t.rule}`,
    } as CSSProperties,

    noteTitle: {
        fontSize: '15px',
        fontWeight: 600,
        color: t.ink,
        margin: spacing.none,
        letterSpacing: '-0.01em',
        fontFamily: t.fontSans,
    } as CSSProperties,

    noteDescription: {
        fontSize: '13px',
        fontWeight: 400,
        color: t.inkMid,
        margin: spacing.none,
        lineHeight: 1.5,
        fontFamily: t.fontSans,
    } as CSSProperties,

    noteTime: {
        fontSize: '12px',
        fontWeight: 500,
        color: t.inkMuted,
        margin: spacing.none,
        fontFamily: t.fontMono,
    } as CSSProperties,

    noteDivider: {
        height: '1px',
        backgroundColor: t.rule,
        width: '100%',
        marginTop: '10px',
        marginBottom: '10px',
    } as CSSProperties,

    noteRightColumn: {
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.sm,
        width: '100%',
    } as CSSProperties,

    noteResponsibilityItem: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: spacing.sm,
    } as CSSProperties,

    noteListIcon: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: '3px',
        flexShrink: 0,
    } as CSSProperties,

    noteItemText: {
        fontSize: '13.5px',
        fontWeight: 400,
        color: t.inkMid,
        margin: spacing.none,
        textAlign: 'left',
        lineHeight: 1.55,
        fontFamily: t.fontSans,
    } as CSSProperties,

    imageWrapper: {
        marginTop: '12px',
        width: '100%',
        borderRadius: radius.item,
        overflow: 'hidden',
        border: `1px solid ${t.rule}`,
        backgroundColor: t.paper,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    } as CSSProperties,

    image: {
        width: '100%',
        height: 'auto',
        maxHeight: '200px',
        objectFit: 'cover',
        display: 'block',
        borderRadius: radius.miniImage,
    } as CSSProperties,

    noteImageWrapper: {
        marginTop: '10px',
        width: '100%',
        borderRadius: radius.miniImage,
        overflow: 'hidden',
        border: `1px solid ${t.rule}`,
        backgroundColor: t.paper,
    } as CSSProperties,

    noteImage: {
        width: '100%',
        height: 'auto',
        maxHeight: '140px',
        objectFit: 'cover',
        display: 'block',
        borderRadius: radius.bar,
    } as CSSProperties,

    actionBtn: {
        marginTop: spacing.md,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        paddingTop: '7px',
        paddingBottom: '7px',
        paddingLeft: '14px',
        paddingRight: '14px',
        borderRadius: radius.pill,
        backgroundColor: t.paperSubtle,
        border: `1px solid ${t.rule}`,
        color: t.ink,
        fontSize: '12.5px',
        fontWeight: 600,
        fontFamily: t.fontSans,
        cursor: 'pointer',
        transition: 'background-color 0.2s ease, border-color 0.2s ease',
        width: 'fit-content',
    } as CSSProperties,
};
