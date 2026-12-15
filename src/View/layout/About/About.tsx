import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import CardInfo from "../../Components/CardInfo/CardInfo";
import CardItem from "../../Components/CardItem/CardItem";
import ChatBubbleItem from "../../Components/ChatBubbleItem/ChatBubbleItem";
import { useAbout } from "../../../ViewModel/useAbout";
import { styles, sectionBadge, sectionTitle, sectionDivider } from "./AboutStyle";

interface SkillItem {
    id: string;
    title: string;
    des: string;
    responsibilities: string[];
}

interface ExperienceItem {
    id: string;
    title: string;
    des: string;
    time?: string;
    responsibilities: string[];
}

interface CertResponsibilityLink {
    text: string;
    link: string;
}

interface CertItem {
    id: string;
    title: string;
    des: string;
    responsibilities: Array<string | CertResponsibilityLink>;
}

interface FaqItem {
    question: string;
    answer: string;
}

const About = () => {
    const { highlightedId, btnHover, setBtnHover, opentIndex, setOpentIndex } = useAbout();
    const { t } = useTranslation();
    const [hoveredLinkKey, setHoveredLinkKey] = useState<string | null>(null);

    const skillsData = (t('aboutPage.skillsData', { returnObjects: true }) as SkillItem[]) || [];
    const projectsData = (t('aboutPage.projectsData', { returnObjects: true }) as ExperienceItem[]) || [];
    const educationData = (t('aboutPage.educationData', { returnObjects: true }) as CertItem[]) || [];
    const awardsData = (t('aboutPage.awardsData', { returnObjects: true }) as SkillItem[]) || [];
    const clientFAQs = (t('aboutPage.clientFAQs', { returnObjects: true }) as FaqItem[]) || [];

    return (
        <section id="about" style={styles.mainSection}>
            <div style={styles.contentContainer}>
                {/* ── 1. Intro Header ── */}
                <header style={styles.headerContainer}>
                    <h1 style={styles.headerTitle}>
                        {t('aboutPage.greeting')}
                        <span style={styles.headerSpan}>{t('aboutPage.nameIntro')}</span>
                    </h1>
                    <p style={styles.headerText}>{t('aboutPage.introText')}</p>
                    <Link
                        to="/contact"
                        style={styles.contactBtn(btnHover)}
                        onMouseEnter={() => setBtnHover(true)}
                        onMouseLeave={() => setBtnHover(false)}
                    >
                        {t('aboutPage.contactMe')}
                    </Link>
                </header>

                {/* ── 2. Experience ── */}
                <div style={styles.sectionWrapper}>
                    <span style={sectionBadge}>{t('aboutPage.badges.experience')}</span>
                    <h2 style={sectionTitle}>{t('aboutPage.titles.professionalHistory')}</h2>
                    <hr style={sectionDivider} />

                    <div style={styles.listContainer}>
                        {projectsData.map((item) => {
                            const trimmedTitle = item.title.trim();
                            const isSelected = highlightedId === trimmedTitle;
                            return (
                                <div
                                    key={item.id}
                                    id={trimmedTitle}
                                    style={styles.experienceCardWrap(isSelected)}
                                >
                                    <CardItem
                                        title={item.title}
                                        des={item.des}
                                        responsibilities={item.responsibilities}
                                        time={item.time}
                                    />
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* ── 3. Education & Certificates ── */}
                <div style={styles.sectionWrapper}>
                    <span style={sectionBadge}>{t('aboutPage.badges.education')}</span>
                    <h2 style={sectionTitle}>{t('aboutPage.titles.academicBackground')}</h2>
                    <hr style={sectionDivider} />

                    <div style={styles.fullWidth}>
                        <CardInfo />
                    </div>

                    <div style={styles.subSectionSpacer}>
                        <div style={styles.timelineList}>
                            {educationData.map((item, idx) => {
                                const hasNext = idx < educationData.length - 1;
                                return (
                                    <div key={item.id} style={styles.timelineRow}>
                                        <div style={styles.timelineRail}>
                                            <div style={styles.timelineDot} />
                                            {hasNext && <div style={styles.timelineLine} />}
                                        </div>

                                        <div style={styles.timelineContent(hasNext)}>
                                            <div style={styles.timelineCard}>
                                                <span style={styles.timelineBadge}>{item.des}</span>
                                                <h3 style={styles.timelineTitle}>{item.title}</h3>

                                                <ul style={styles.timelineBullets}>
                                                    {item.responsibilities.map((resp, rIdx) => {
                                                        const linkKey = `${item.id}-${rIdx}`;
                                                        return (
                                                            <li key={rIdx} style={styles.timelineBulletItem}>
                                                                {typeof resp === 'object' && resp !== null && resp.link ? (
                                                                    <a
                                                                        href={resp.link}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        style={styles.timelineLink(hoveredLinkKey === linkKey)}
                                                                        onMouseEnter={() => setHoveredLinkKey(linkKey)}
                                                                        onMouseLeave={() => setHoveredLinkKey(null)}
                                                                    >
                                                                        {resp.text}
                                                                    </a>
                                                                ) : typeof resp === 'string' ? (
                                                                    resp
                                                                ) : (
                                                                    resp?.text
                                                                )}
                                                            </li>
                                                        );
                                                    })}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* ── 4. Technical Skills ── */}
                <div style={styles.sectionWrapper}>
                    <span style={sectionBadge}>{t('aboutPage.badges.skills')}</span>
                    <h2 style={sectionTitle}>{t('aboutPage.titles.technicalSkills')}</h2>
                    <hr style={sectionDivider} />

                    <div style={styles.gridContainer}>
                        {skillsData.map((item) => (
                            <CardItem
                                key={item.id}
                                title={item.title}
                                des={item.des}
                                responsibilities={item.responsibilities}
                                variant="note"
                            />
                        ))}
                    </div>
                </div>

                {/* ── 5. Awards ── */}
                <div style={styles.sectionWrapper}>
                    <span style={sectionBadge}>{t('aboutPage.badges.awards')}</span>
                    <h2 style={sectionTitle}>{t('aboutPage.titles.honorsAndRecognition')}</h2>
                    <hr style={sectionDivider} />

                    <div style={styles.gridContainer2Col}>
                        {awardsData.map((item) => (
                            <CardItem
                                key={item.id}
                                title={item.title}
                                des={item.des}
                                responsibilities={item.responsibilities}
                                variant="note"
                            />
                        ))}
                    </div>
                </div>

                {/* ── 6. FAQ ── */}
                <div id="FAQ" style={styles.sectionWrapper}>
                    <span style={sectionBadge}>{t('aboutPage.badges.faq')}</span>
                    <h2 style={sectionTitle}>{t('aboutPage.titles.frequentlyAskedQuestions')}</h2>
                    <hr style={sectionDivider} />

                    <div style={styles.faqContainer}>
                        {clientFAQs.map((faq, index) => (
                            <ChatBubbleItem
                                key={index}
                                question={faq.question}
                                answer={faq.answer}
                                isOpen={opentIndex === index}
                                onToggle={() => setOpentIndex(opentIndex === index ? null : index)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
