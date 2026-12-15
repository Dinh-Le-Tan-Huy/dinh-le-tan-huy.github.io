import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Input from '../../Components/Input/Input';
import { ContactStyle } from './ContactStyle';
import { useContact } from '../../../ViewModel/useContact';
import { useMediaQuery } from '../../../ViewModel/useMediaQuery';
import { t as themeTokens } from '../../DesignSystem/token';

const SocialLink = ({ label, href }: { label: string; href: string }) => {
    const [isHover, setIsHover] = useState(false);
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            style={ContactStyle.socialLink(isHover)}
            onMouseEnter={() => setIsHover(true)}
            onMouseLeave={() => setIsHover(false)}
        >
            {label} ↗
        </a>
    );
};

const EmailLink = ({ email }: { email: string }) => {
    const [isHover, setIsHover] = useState(false);
    return (
        <a
            href={`mailto:${email}`}
            style={{
                ...ContactStyle.infoValue,
                color: isHover ? themeTokens.accent : themeTokens.ink,
            }}
            onMouseEnter={() => setIsHover(true)}
            onMouseLeave={() => setIsHover(false)}
        >
            {email}
        </a>
    );
};

const Contact = () => {
    const { t } = useTranslation();
    const isMobile = useMediaQuery('(max-width: 768px)');
    const {
        email, name, message, phone, isLoading, submitted, isFormValid, errors,
        handleChangeField, handleSend,
    } = useContact();

    const [searchParams] = useSearchParams();
    const [isButtonHovered, setIsButtonHovered] = useState(false);

    useEffect(() => {
        const project = searchParams.get('project');
        if (project) {
            handleChangeField('message', `${t('contactPage.projectTemplate')}"${project}".`);
        }
    }, [searchParams, t, handleChangeField]);

    return (
        <section style={ContactStyle.page}>
            <div style={ContactStyle.container(isMobile)}>
                {/* ── Left Panel ── */}
                <div style={ContactStyle.leftPanel(isMobile)}>
                    <div>
                        <h1 style={ContactStyle.heading}>{t('contactPage.heading')}</h1>
                        <p style={ContactStyle.subheading}>{t('contactPage.subheading')}</p>

                        <div style={ContactStyle.infoList}>
                            <div style={ContactStyle.infoItem}>
                                <h2 style={ContactStyle.infoLabel}>{t('contactPage.emailLabel')}</h2>
                                <EmailLink email="t.huy030826@gmail.com" />
                            </div>
                            <div style={ContactStyle.infoItem}>
                                <h2 style={ContactStyle.infoLabel}>{t('contactPage.phoneLabel')}</h2>
                                <span style={ContactStyle.infoValue}>093.222.4895</span>
                            </div>
                            <div style={ContactStyle.infoItem}>
                                <h2 style={ContactStyle.infoLabel}>{t('contactPage.locationLabel')}</h2>
                                <span style={ContactStyle.infoValue}>{t('contactPage.location')}</span>
                            </div>
                        </div>
                    </div>

                    <div style={ContactStyle.socialLinks}>
                        <SocialLink label="LinkedIn" href="https://www.linkedin.com/in/tan-huy-673408342/" />
                        <SocialLink label="GitHub" href="https://github.com/Dinh-Le-Tan-Huy" />
                    </div>
                </div>

                {/* ── Right Panel: Contact Form ── */}
                <div style={ContactStyle.rightPanel(isMobile)}>
                    <Input
                        title={t('contactPage.form.nameLabel')}
                        placeholder={t('contactPage.form.namePlaceholder')}
                        titleStyle={ContactStyle.inputTitle}
                        value={name}
                        onChangeText={(val) => handleChangeField('name', val)}
                        errorMessage={submitted ? errors.name : undefined}
                    />

                    <Input
                        title={t('contactPage.form.emailLabel')}
                        placeholder={t('contactPage.form.emailPlaceholder')}
                        titleStyle={ContactStyle.inputTitle}
                        value={email}
                        onChangeText={(val) => handleChangeField('email', val)}
                        errorMessage={submitted ? errors.email : undefined}
                    />

                    <Input
                        title={t('contactPage.form.phoneLabel')}
                        placeholder={t('contactPage.form.phonePlaceholder')}
                        titleStyle={ContactStyle.inputTitle}
                        value={phone ?? ''}
                        onChangeText={(val) => handleChangeField('phone', val)}
                    />

                    <Input
                        title={t('contactPage.form.messageLabel')}
                        placeholder={t('contactPage.form.messagePlaceholder')}
                        statusCountText={true}
                        maxLength={200}
                        multiline={true}
                        titleStyle={ContactStyle.inputTitle}
                        value={message}
                        onChangeText={(val) => handleChangeField('message', val)}
                        errorMessage={submitted ? errors.message : undefined}
                    />

                    <button
                        type="button"
                        onClick={handleSend}
                        onMouseEnter={() => setIsButtonHovered(true)}
                        onMouseLeave={() => setIsButtonHovered(false)}
                        style={ContactStyle.buttonBase(isFormValid, isLoading, isButtonHovered)}
                        disabled={!isFormValid || isLoading}
                    >
                        {isLoading ? t('contactPage.form.sending') : t('contactPage.form.send')}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Contact;
