import type { CSSProperties } from 'react';
import { spacing } from '../../DesignSystem/Spacing';
import { radius } from '../../DesignSystem/Radius';
import { typography } from '../../DesignSystem/Typography';
import { tokens } from '../About/AboutStyle';

export { tokens };

export const styles = {
    page: {
        maxWidth: '960px',
        width: '100%',
        margin: '0 auto',
        paddingTop: 'clamp(112px, 12vw, 152px)',
        paddingInline: 'clamp(20px, 5vw, 40px)',
        paddingBottom: spacing.bottom,
        color: tokens.inkMid,
        fontFamily: tokens.fontSans,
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
        fontFamily: tokens.fontMono,
        fontSize: '13px',
        letterSpacing: '0.02em',
        color: tokens.inkMuted,
    } as CSSProperties,

    metaLive: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: spacing.sm,
        color: tokens.ink,
    } as CSSProperties,

    liveDot: {
        width: '7px',
        height: '7px',
        borderRadius: radius.circle,
        backgroundColor: tokens.accent,
        boxShadow: `0 0 0 3px ${tokens.accentLight}`,
        flex: 'none',
    } as CSSProperties,

    title: {
        margin: spacing.none,
        fontFamily: tokens.fontSans,
        fontSize: 'clamp(40px, 6vw, 56px)',
        fontWeight: 500,
        fontStyle: 'normal',
        lineHeight: 1.05,
        letterSpacing: '-0.02em',
        color: tokens.ink,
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
        lineHeight: 1.6,
        color: tokens.inkMid,
    } as CSSProperties,

    section: {
        marginTop: spacing.xxxl,
    } as CSSProperties,

    sectionHead: (isMobile: boolean): CSSProperties => ({
        display: 'grid',
        gridTemplateColumns: isMobile ? '3rem minmax(0, 1fr) auto' : '4rem minmax(0, 1fr) auto',
        alignItems: 'baseline',
        paddingBottom: '12px',
        borderBottom: `1px solid ${tokens.ink}`,
    }),

    sectionIndex: {
        fontFamily: tokens.fontMono,
        fontSize: '13px',
        color: tokens.inkMuted,
    } as CSSProperties,

    sectionTitle: {
        ...typography.heading1,
        margin: spacing.none,
        fontWeight: 500,
        fontStyle: 'normal',
        letterSpacing: '-0.01em',
        color: tokens.ink,
    } as CSSProperties,

    sectionCount: {
        fontFamily: tokens.fontMono,
        fontSize: '13px',
        color: tokens.inkMuted,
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
        paddingLeft: spacing.none,
        borderBottom: `1px solid ${tokens.rule}`,
        color: 'inherit',
        textDecoration: 'none',
        cursor: isClickable ? 'pointer' : 'default',
        backgroundColor: isHovered ? tokens.paperSubtle : 'transparent',
        transition: 'background-color 180ms ease-out',
    }),

    year: {
        paddingLeft: '2px',
        fontFamily: tokens.fontMono,
        fontSize: '13px',
        color: tokens.inkMuted,
    } as CSSProperties,

    thumb: {
        gridArea: 'thumb',
        alignSelf: 'start',
        display: 'grid',
        placeItems: 'center',
        width: '64px',
        aspectRatio: '16 / 10',
        overflow: 'hidden',
        border: `1px solid ${tokens.rule}`,
        borderRadius: radius.miniImage,
        backgroundColor: tokens.paperSubtle,
        fontFamily: tokens.fontMono,
        fontSize: '13px',
        color: tokens.inkMuted,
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
        fontWeight: 500,
        lineHeight: 1.3,
        color: tokens.ink,
        whiteSpace: isMobile ? 'normal' : 'nowrap',
    }),

    domain: {
        fontFamily: tokens.fontMono,
        fontSize: '13px',
        color: tokens.inkMuted,
        overflowWrap: 'anywhere',
    } as CSSProperties,

    sub: {
        ...typography.body2,
        fontWeight: 400,
        display: 'block',
        marginTop: spacing.xs,
        color: tokens.inkMuted,
    } as CSSProperties,

    subKind: {
        color: tokens.inkMid,
    } as CSSProperties,

    stack: {
        fontFamily: tokens.fontMono,
        fontSize: '13px',
        color: tokens.inkMid,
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
        color: tokens.ink,
        whiteSpace: 'nowrap',
    }),

    arrow: (isActive: boolean, reduceMotion: boolean): CSSProperties => ({
        display: 'inline-block',
        color: isActive ? tokens.accent : 'inherit',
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
        border: `1px solid ${isHovered ? tokens.accentMid : tokens.rule}`,
        borderRadius: radius.pill,
        backgroundColor: tokens.paper,
        fontSize: '13px',
        color: isHovered ? tokens.accent : tokens.ink,
        textDecoration: 'none',
        whiteSpace: 'nowrap',
        transition: 'border-color 180ms ease-out, color 180ms ease-out',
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
        border: `1px solid ${tokens.rule}`,
        borderRadius: radius.miniImage,
        backgroundColor: tokens.paperSubtle,
        boxShadow: tokens.shadow,
    } as CSSProperties,

    previewImg: {
        display: 'block',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'top center',
    } as CSSProperties,
};

