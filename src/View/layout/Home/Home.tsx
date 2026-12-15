import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { projectImageUrl, type Project } from '../../../ViewModel/useProjects';
import { useMediaQuery } from '../../../ViewModel/useMediaQuery';
import { styles } from './HomeStyle';

interface CapabilityItem {
    id: string;
    title: string;
    description: string;
    stack: string;
}

export const Home = () => {
    const { t } = useTranslation();
    const isMobile = useMediaQuery('(max-width: 768px)');

    const [ctaPrimaryHover, setCtaPrimaryHover] = useState(false);
    const [ctaSecondaryHover, setCtaSecondaryHover] = useState(false);
    const [allLinkHover, setAllLinkHover] = useState(false);
    const [hoveredCard, setHoveredCard] = useState<string | null>(null);
    const [closingBtnHover, setClosingBtnHover] = useState(false);
    const [closingLinkHover, setClosingLinkHover] = useState(false);

    const rawProjects = t('projectsPage.items', { returnObjects: true });
    const rawFeaturedIds = t('homePage.featuredIds', { returnObjects: true });
    const rawCapabilities = t('homePage.capabilities', { returnObjects: true });

    const featuredProjects = useMemo(() => {
        const items = Array.isArray(rawProjects) ? (rawProjects as Project[]) : [];
        const ids = Array.isArray(rawFeaturedIds) ? (rawFeaturedIds as string[]) : [];
        return ids
            .map((id) => items.find((p) => p.id === id))
            .filter((p): p is Project => Boolean(p && p.links.length > 0));
    }, [rawProjects, rawFeaturedIds]);

    const capabilities = useMemo(
        () => (Array.isArray(rawCapabilities) ? (rawCapabilities as CapabilityItem[]) : []),
        [rawCapabilities]
    );

    return (
        <div style={styles.page}>
            {/* ── 1. Hero ── */}
            <section style={styles.hero}>
                <p style={styles.eyebrow}>
                    <span style={styles.liveDot} aria-hidden="true" />
                    <span>{t('homePage.eyebrow')}</span>
                </p>

                <h1 style={styles.heroTitle}>
                    <span style={styles.headlineLead}>{t('homePage.headlineLead')}</span>{' '}
                    <span style={styles.headlineMuted}>{t('homePage.headlineMuted')}</span>
                </h1>

                <p style={styles.summary}>{t('homePage.summary')}</p>

                <div style={styles.heroCtas}>
                    <Link
                        to="/projects"
                        style={styles.primaryBtn(ctaPrimaryHover)}
                        onMouseEnter={() => setCtaPrimaryHover(true)}
                        onMouseLeave={() => setCtaPrimaryHover(false)}
                    >
                        {t('homePage.ctaProjects')}
                    </Link>

                    <Link
                        to="/contact"
                        style={styles.secondaryBtn(ctaSecondaryHover)}
                        onMouseEnter={() => setCtaSecondaryHover(true)}
                        onMouseLeave={() => setCtaSecondaryHover(false)}
                    >
                        {t('homePage.ctaContact')}
                    </Link>
                </div>
            </section>

            {/* ── 2. Selected Work ── */}
            <section style={styles.section} aria-labelledby="home-featured-title">
                <div style={styles.sectionHeader}>
                    <div>
                        <h2 id="home-featured-title" style={styles.sectionTitle}>
                            {t('homePage.featuredTitle')}
                        </h2>
                        <p style={styles.sectionSubtitle}>{t('homePage.featuredSubtitle')}</p>
                    </div>
                    <Link
                        to="/projects"
                        style={styles.sectionLink(allLinkHover)}
                        onMouseEnter={() => setAllLinkHover(true)}
                        onMouseLeave={() => setAllLinkHover(false)}
                    >
                        <span>{t('homePage.viewAllProjects')}</span>
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>

                <div style={styles.grid3(isMobile)}>
                    {featuredProjects.map((project) => {
                        const isHovered = hoveredCard === project.id;
                        const imgSrc = projectImageUrl(project.image);
                        const primaryUrl = project.links[0].url;
                        return (
                            <a
                                key={project.id}
                                href={primaryUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={styles.featuredCard(isHovered)}
                                onMouseEnter={() => setHoveredCard(project.id)}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                {imgSrc && (
                                    <div style={styles.featuredMedia}>
                                        <img
                                            src={imgSrc}
                                            alt={project.name}
                                            loading="lazy"
                                            style={styles.featuredImg}
                                        />
                                    </div>
                                )}
                                <div style={styles.featuredBody}>
                                    <div>
                                        <h3 style={styles.featuredName}>{project.name}</h3>
                                        <p style={styles.featuredRole}>
                                            {project.kind} · {project.role}
                                        </p>
                                    </div>
                                    <div style={styles.featuredFooter}>
                                        <span style={styles.featuredDomain}>
                                            {project.domain ?? project.stack.join(' · ')}
                                        </span>
                                        <span style={styles.featuredArrow(isHovered)} aria-hidden="true">
                                            ↗
                                        </span>
                                    </div>
                                </div>
                            </a>
                        );
                    })}
                </div>
            </section>

            {/* ── 3. What I Build ── */}
            <section style={styles.section} aria-labelledby="home-capabilities-title">
                <div style={styles.sectionHeader}>
                    <h2 id="home-capabilities-title" style={styles.sectionTitle}>
                        {t('homePage.capabilitiesTitle')}
                    </h2>
                </div>

                <div style={styles.grid3(isMobile)}>
                    {capabilities.map((cap) => (
                        <div key={cap.id} style={styles.capabilityTile}>
                            <div>
                                <h3 style={styles.capabilityTitle}>{cap.title}</h3>
                                <p style={styles.capabilityDesc}>{cap.description}</p>
                            </div>
                            <p style={styles.capabilityStack}>{cap.stack}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── 4. Closing CTA ── */}
            <section style={styles.closingBox(isMobile)} aria-labelledby="home-closing-title">
                <h2 id="home-closing-title" style={styles.closingTitle}>
                    {t('homePage.closingTitle')}
                </h2>
                <p style={styles.closingSubtitle}>{t('homePage.closingSubtitle')}</p>
                <div style={styles.closingActions}>
                    <Link
                        to="/contact"
                        style={styles.primaryBtn(closingBtnHover)}
                        onMouseEnter={() => setClosingBtnHover(true)}
                        onMouseLeave={() => setClosingBtnHover(false)}
                    >
                        {t('homePage.ctaContact')}
                    </Link>
                    <Link
                        to="/about"
                        style={styles.textLink(closingLinkHover)}
                        onMouseEnter={() => setClosingLinkHover(true)}
                        onMouseLeave={() => setClosingLinkHover(false)}
                    >
                        {t('homePage.closingAbout')} →
                    </Link>
                </div>
            </section>
        </div>
    );
};
