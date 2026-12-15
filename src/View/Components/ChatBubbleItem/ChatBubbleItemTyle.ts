import { type CSSProperties } from 'react';
import { t } from '../../DesignSystem/token';
import { spacing } from '../../DesignSystem/Spacing';
import { radius } from '../../DesignSystem/Radius';

export const styles = {
    container: {
        marginBottom: spacing.sm,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        width: '100%',
    } as CSSProperties,

    questionButton: (isOpen: boolean, isHovered: boolean): CSSProperties => ({
        paddingTop: '18px',
        paddingBottom: '18px',
        paddingLeft: spacing.lg,
        paddingRight: spacing.lg,
        borderRadius: radius.card,
        border: `1px solid ${isOpen ? t.accentMid : isHovered ? t.inkMuted : t.rule}`,
        backgroundColor: isHovered || isOpen ? t.paperCard : t.paperSubtle,
        color: t.ink,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: spacing.md,
        fontSize: 'clamp(14px, 1.5vw, 15.5px)',
        fontWeight: 600,
        lineHeight: '1.5',
        textAlign: 'left',
        width: '100%',
        transition: 'background-color 0.2s ease, border-color 0.2s ease',
        fontFamily: t.fontSans,
    }),

    iconWrapper: (isOpen: boolean): CSSProperties => ({
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: '26px',
        width: '26px',
        height: '26px',
        borderRadius: radius.circle,
        border: `1px solid ${isOpen ? t.accent : t.rule}`,
        color: isOpen ? t.accent : t.inkMid,
        backgroundColor: isOpen ? t.accentLight : t.paperCard,
        fontSize: '17px',
        lineHeight: 1,
        flexShrink: 0,
        transition: 'transform 0.25s ease, border-color 0.25s ease, color 0.25s ease, background-color 0.25s ease',
        transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
    }),

    answerWrapper: (isOpen: boolean): CSSProperties => ({
        display: 'flex',
        justifyContent: 'flex-start',
        marginTop: isOpen ? spacing.sm : spacing.none,
        maxHeight: isOpen ? '600px' : '0px',
        opacity: isOpen ? 1 : 0,
        overflow: 'hidden',
        width: '100%',
        transition: 'max-height 0.35s ease, opacity 0.25s ease, margin-top 0.2s ease',
    }),

    answerBubble: {
        paddingTop: spacing.md,
        paddingBottom: spacing.md,
        paddingLeft: spacing.lg,
        paddingRight: spacing.lg,
        backgroundColor: t.paperCard,
        border: `1px solid ${t.rule}`,
        color: t.inkMid,
        borderRadius: radius.card,
        width: '100%',
        fontSize: 'clamp(14px, 1.2vw, 15px)',
        lineHeight: '1.7',
        fontWeight: 400,
        fontFamily: t.fontSans,
    } as CSSProperties,
};
