import type { CSSProperties } from 'react';
import { spacing } from '../../DesignSystem/Spacing';
import { radius } from '../../DesignSystem/Radius';
import { typography } from '../../DesignSystem/Typography';
import { t } from '../../DesignSystem/token';

export const styles = {
    page: {
        maxWidth: t.containerMax,
        width: '100%',
        marginLeft: 'auto',
        marginRight: 'auto',
        paddingTop: 'clamp(112px, 12vw, 152px)',
        paddingLeft: 'clamp(20px, 5vw, 40px)',
        paddingRight: 'clamp(20px, 5vw, 40px)',
        paddingBottom: spacing.bottom,
        color: t.inkMid,
        fontFamily: t.fontSans,
        boxSizing: 'border-box',
    } as CSSProperties,

    meta: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        rowGap: spacing.xs,
        columnGap: spacing.md,
        margin: spacing.none,
        marginBottom: spacing.lg,
        fontFamily: t.fontMono,
        fontSize: '13px',
        letterSpacing: '0.02em',
        color: t.inkMuted,
    } as CSSProperties,

    metaLive: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: spacing.sm,
        color: t.ink,
    } as CSSProperties,

    liveDot: {
        width: '8px',
        height: '8px',
        borderRadius: radius.circle,
        backgroundColor: t.success,
        flex: 'none',
    } as CSSProperties,

    title: {
        margin: spacing.none,
        fontFamily: t.fontSans,
        fontSize: 'clamp(36px, 5.4vw, 56px)',
        fontWeight: 600,
        fontStyle: 'normal',
        lineHeight: 1.08,
        letterSpacing: '-0.03em',
        color: t.ink,
        overflowWrap: 'anywhere',
        minWidth: 0,
    } as CSSProperties,

    intro: {
        ...typography.body1,
        fontWeight: 400,
        maxWidth: '56ch',
        margin: spacing.none,
        marginTop: spacing.md,
        fontSize: '17px',
        lineHeight: 1.65,
        color: t.inkMid,
    } as CSSProperties,

    section: {
        marginTop: spacing.xxxl,
    } as CSSProperties,

    sectionHead: (isMobile: boolean): CSSProperties => ({
        display: 'grid',
        gridTemplateColumns: isMobile ? '3rem minmax(0, 1fr) auto' : '4rem minmax(0, 1fr) auto',
        alignItems: 'baseline',
        paddingBottom: '12px',
        borderBottom: `1px solid ${t.rule}`,
    }),

    sectionIndex: {
        fontFamily: t.fontMono,
        fontSize: '13px',
        color: t.inkMuted,
    } as CSSProperties,

    sectionTitle: {
        ...typography.heading1,
        margin: spacing.none,
        fontWeight: 600,
        fontStyle: 'normal',
        letterSpacing: '-0.015em',
        color: t.ink,
    } as CSSProperties,

    sectionCount: {
        fontFamily: t.fontMono,
        fontSize: '13px',
        color: t.inkMuted,
    } as CSSProperties,

    list: {
        listStyle: 'none',
        margin: spacing.none,
        padding: spacing.none,
    } as CSSProperties,

    row: (isMobile: boolean, isHovered: boolean, isClickable: boolean): CSSProperties => ({
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: isMobile
            ? '64px minmax(0, 1fr) auto'
            : '4rem minmax(0, 1fr) minmax(0, 180px) 240px',
        gridTemplateAreas: isMobile
            ? "'thumb body action' 'thumb links links'"
            : undefined,
        alignItems: 'center',
        columnGap: spacing.md,
        rowGap: isMobile ? spacing.sm : undefined,
        paddingTop: spacing.md,
        paddingBottom: spacing.md,
        paddingRight: isMobile ? spacing.none : spacing.sm,
        paddingLeft: isMobile ? spacing.none : spacing.sm,
        borderRadius: isMobile ? '0px' : radius.item,
        borderBottom: `1px solid ${t.rule}`,
        color: 'inherit',
        textDecoration: 'none',
        cursor: isClickable ? 'pointer' : 'default',
        backgroundColor: isHovered ? t.paperSubtle : 'transparent',
        transition: 'background-color 180ms ease-out',
    }),

    year: {
        paddingLeft: '2px',
        fontFamily: t.fontMono,
        fontSize: '13px',
        color: t.inkMuted,
    } as CSSProperties,

    thumb: {
        gridArea: 'thumb',
        alignSelf: 'start',
        display: 'grid',
        placeItems: 'center',
        width: '64px',
        aspectRatio: '16 / 10',
        overflow: 'hidden',
        border: `1px solid ${t.rule}`,
        borderRadius: radius.miniImage,
        backgroundColor: t.paperSubtle,
        fontFamily: t.fontMono,
        fontSize: '13px',
        color: t.inkMuted,
    } as CSSProperties,

    thumbImg: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'top center',
        display: 'block',
    } as CSSProperties,

    body: (isMobile: boolean): CSSProperties => ({
        minWidth: 0,
        gridArea: isMobile ? 'body' : undefined,
    }),

    nameLine: (isMobile: boolean, isHovered: boolean, reduceMotion: boolean): CSSProperties => ({
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        rowGap: spacing.xs,
        columnGap: spacing.sm,
        transform: !isMobile && isHovered && !reduceMotion ? 'translateX(6px)' : 'none',
        transition: reduceMotion ? 'none' : 'transform 220ms cubic-bezier(0.2, 0.7, 0.2, 1)',
    }),

    name: (isMobile: boolean): CSSProperties => ({
        ...typography.heading3,
        fontSize: isMobile ? '17px' : '19px',
        fontWeight: 600,
        lineHeight: 1.3,
        color: t.ink,
        whiteSpace: isMobile ? 'normal' : 'nowrap',
    }),

    domain: {
        fontFamily: t.fontMono,
        fontSize: '13px',
        color: t.inkMuted,
        overflowWrap: 'anywhere',
    } as CSSProperties,

    sub: {
        ...typography.body2,
        fontWeight: 400,
        display: 'block',
        marginTop: spacing.xs,
        color: t.inkMuted,
    } as CSSProperties,

    subKind: {
        color: t.inkMid,
    } as CSSProperties,

    stack: {
        fontFamily: t.fontMono,
        fontSize: '13px',
        color: t.inkMid,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
    } as CSSProperties,

    actions: (isMobile: boolean, isMulti: boolean): CSSProperties => ({
        display: 'flex',
        justifyContent: isMobile && isMulti ? 'flex-start' : 'flex-end',
        flexWrap: isMobile && isMulti ? 'wrap' : 'nowrap',
        gap: spacing.sm,
        gridArea: isMobile ? (isMulti ? 'links' : 'action') : undefined,
        alignSelf: isMobile ? 'start' : undefined,
    }),

    visit: (isMobile: boolean): CSSProperties => ({
        ...typography.label1,
        fontWeight: 500,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: isMobile ? 'center' : 'flex-end',
        gap: '6px',
        minWidth: isMobile ? '32px' : undefined,
        minHeight: isMobile ? '32px' : undefined,
        color: t.ink,
        whiteSpace: 'nowrap',
    }),

    arrow: (isActive: boolean, reduceMotion: boolean): CSSProperties => ({
        display: 'inline-block',
        color: isActive ? t.accent : 'inherit',
        transform: isActive && !reduceMotion ? 'translate(2px, -2px)' : 'none',
        transition: reduceMotion
            ? 'none'
            : 'transform 220ms cubic-bezier(0.2, 0.7, 0.2, 1), color 180ms ease-out',
    }),

    storeBtn: (isHovered: boolean): CSSProperties => ({
        ...typography.label2,
        position: 'relative',
        zIndex: 1,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        minHeight: '36px',
        paddingLeft: spacing.md,
        paddingRight: spacing.md,
        border: `1px solid ${isHovered ? t.accentMid : t.rule}`,
        borderRadius: radius.pill,
        backgroundColor: isHovered ? t.paperCard : t.paper,
        fontSize: '13px',
        color: isHovered ? t.accent : t.ink,
        textDecoration: 'none',
        whiteSpace: 'nowrap',
        transition: 'border-color 180ms ease-out, color 180ms ease-out, background-color 180ms ease-out',
    }),

    previewContainer: {
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 50,
        pointerEvents: 'none',
    } as CSSProperties,

    previewFrame: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '340px',
        aspectRatio: '16 / 10',
        margin: spacing.none,
        overflow: 'hidden',
        border: `1px solid ${t.rule}`,
        borderRadius: radius.card,
        backgroundColor: t.paperCard,
        boxShadow: t.shadowLg,
    } as CSSProperties,

    previewImg: {
        display: 'block',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'top center',
    } as CSSProperties,
};
