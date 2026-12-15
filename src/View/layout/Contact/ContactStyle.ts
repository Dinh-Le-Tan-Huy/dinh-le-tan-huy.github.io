import { type CSSProperties } from 'react';
import { t } from '../../DesignSystem/token';
import { spacing } from '../../DesignSystem/Spacing';
import { radius } from '../../DesignSystem/Radius';
import { typography } from '../../DesignSystem/Typography';

export const ContactStyle = {
    page: {
        width: '100%',
        maxWidth: t.containerMax,
        marginLeft: 'auto',
        marginRight: 'auto',
        paddingTop: 'clamp(112px, 12vw, 152px)',
        paddingLeft: 'clamp(20px, 5vw, 40px)',
        paddingRight: 'clamp(20px, 5vw, 40px)',
        paddingBottom: spacing.bottom,
        boxSizing: 'border-box',
        fontFamily: t.fontSans,
    } as CSSProperties,

    container: (isMobile: boolean): CSSProperties => ({
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        alignItems: 'flex-start',
        gap: isMobile ? spacing.xxl : spacing.xxxl,
        width: '100%',
    }),

    leftPanel: (isMobile: boolean): CSSProperties => ({
        width: isMobile ? '100%' : '38%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        textAlign: 'left',
        flexShrink: 0,
    }),

    heading: {
        color: t.ink,
        fontWeight: 600,
        fontSize: 'clamp(34px, 4.5vw, 46px)',
        lineHeight: 1.08,
        letterSpacing: '-0.03em',
        fontStyle: 'normal',
        margin: spacing.none,
        fontFamily: t.fontSans,
    } as CSSProperties,

    subheading: {
        ...typography.body1,
        fontWeight: 400,
        color: t.inkMid,
        fontSize: '16px',
        lineHeight: 1.65,
        margin: spacing.none,
        marginTop: spacing.md,
    } as CSSProperties,

    infoList: {
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.lg,
        marginTop: spacing.xxl,
        paddingTop: spacing.xl,
        borderTop: `1px solid ${t.rule}`,
    } as CSSProperties,

    infoItem: {
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.xs,
    } as CSSProperties,

    infoLabel: {
        fontSize: '12px',
        color: t.inkMuted,
        letterSpacing: '0.02em',
        fontWeight: 500,
        margin: spacing.none,
        fontFamily: t.fontSans,
    } as CSSProperties,

    infoValue: {
        fontSize: '15.5px',
        color: t.ink,
        textDecoration: 'none',
        fontWeight: 500,
        transition: 'color 0.2s ease',
        fontFamily: t.fontSans,
    } as CSSProperties,

    socialLinks: {
        display: 'flex',
        gap: spacing.lg,
        marginTop: spacing.xxl,
        borderTop: `1px solid ${t.rule}`,
        paddingTop: spacing.lg,
    } as CSSProperties,

    socialLink: (isHovered: boolean): CSSProperties => ({
        color: isHovered ? t.ink : t.inkMid,
        fontSize: '14.5px',
        textDecoration: 'none',
        transition: 'color 0.2s ease',
        fontWeight: 500,
        fontFamily: t.fontSans,
    }),

    rightPanel: (isMobile: boolean): CSSProperties => ({
        flex: 1,
        width: isMobile ? '100%' : 'auto',
        display: 'flex',
        flexDirection: 'column',
        paddingTop: isMobile ? spacing.lg : spacing.xxl,
        paddingBottom: isMobile ? spacing.lg : spacing.xxl,
        paddingLeft: isMobile ? spacing.lg : spacing.xxl,
        paddingRight: isMobile ? spacing.lg : spacing.xxl,
        boxSizing: 'border-box',
        backgroundColor: t.paperSubtle,
        border: `1px solid ${t.rule}`,
        borderRadius: radius.section,
        gap: spacing.xs,
        textAlign: 'left',
    }),

    inputTitle: {
        color: t.ink,
        fontSize: '13.5px',
        fontWeight: 500,
    } as CSSProperties,

    buttonBase: (isFormValid: boolean, isLoading: boolean, isHovered: boolean): CSSProperties => ({
        marginTop: spacing.md,
        paddingTop: '14px',
        paddingBottom: '14px',
        paddingLeft: spacing.lg,
        paddingRight: spacing.lg,
        backgroundColor: isFormValid
            ? (isHovered && !isLoading ? t.inkSoft : t.ink)
            : t.rule,
        color: isFormValid ? t.paper : t.inkMuted,
        border: 'none',
        borderRadius: radius.pill,
        fontSize: '15px',
        cursor: isLoading ? 'wait' : (isFormValid ? 'pointer' : 'not-allowed'),
        fontWeight: 500,
        letterSpacing: '0.01em',
        transition: 'background-color 0.2s ease, opacity 0.2s ease, transform 0.15s ease',
        opacity: isLoading ? 0.75 : 1,
        transform: isHovered && isFormValid && !isLoading ? 'translateY(-1px)' : 'none',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: t.fontSans,
    }),
};
