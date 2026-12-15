import { type CSSProperties } from 'react';
import { t } from '../../DesignSystem/token';
import { spacing } from '../../DesignSystem/Spacing';
import { radius } from '../../DesignSystem/Radius';
import { typography } from '../../DesignSystem/Typography';

export const InputStyle = {
    wrapper: {
        width: '100%',
        position: 'relative',
        marginBottom: spacing.md,
    } as CSSProperties,

    label: {
        display: 'block',
        textAlign: 'left',
        color: t.ink,
        marginBottom: '6px',
        ...typography.label1,
        fontSize: '13.5px',
        fontWeight: 500,
        fontFamily: t.fontSans,
    } as CSSProperties,

    input: (borderColor: string): CSSProperties => ({
        width: '100%',
        paddingTop: '12px',
        paddingBottom: '12px',
        paddingLeft: spacing.md,
        paddingRight: spacing.md,
        boxSizing: 'border-box',
        backgroundColor: t.paperCard,
        color: t.ink,
        border: `1px solid ${borderColor}`,
        borderRadius: radius.input,
        outline: 'none',
        ...typography.body2,
        fontWeight: 400,
        fontFamily: t.fontSans,
        transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
    }),

    errorText: {
        color: t.danger,
        fontSize: '12px',
        marginTop: spacing.xs,
        display: 'block',
        fontFamily: t.fontSans,
    } as CSSProperties,

    statusStyle: (isLimit: boolean): CSSProperties => ({
        textAlign: 'right',
        marginTop: spacing.xs,
        color: isLimit ? t.danger : t.inkMuted,
        ...typography.caption,
        fontFamily: t.fontMono,
    }),
};
