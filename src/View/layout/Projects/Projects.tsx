import { AnimatePresence, motion } from 'framer-motion';
import {
    projectImageUrl,
    useProjects,
    type Project,
} from '../../../ViewModel/useProjects';
import { styles } from './ProjectsStyle';

const Arrow = ({ active, reduceMotion }: { active: boolean; reduceMotion: boolean }) => (
    <span style={styles.arrow(active, reduceMotion)} aria-hidden="true">
        ↗
    </span>
);

const Thumb = ({ project }: { project: Project }) => {
    const src = projectImageUrl(project.image);
    return (
        <span style={styles.thumb} aria-hidden="true">
            {src ? (
                <img src={src} alt="" loading="lazy" style={styles.thumbImg} />
            ) : (
                project.name.charAt(0)
            )}
        </span>
    );
};

const Projects = () => {
    const {
        t,
        groups,
        total,
        yearRange,
        canHover,
        isMobile,
        hoveredRowId,
        setHoveredRowId,
        hoveredStoreKey,
        setHoveredStoreKey,
        activeProject,
        previewX,
        previewY,
        flip,
        reduceMotion,
        handlePointerMove,
    } = useProjects();

    const newTab = t('projectsPage.newTab');
    const isReduced = Boolean(reduceMotion);

    const renderBody = (p: Project, isHovered: boolean) => (
        <>
            {!isMobile && <span style={styles.year}>{p.year}</span>}
            {isMobile && <Thumb project={p} />}
            <span style={styles.body(isMobile)}>
                <span style={styles.nameLine(isMobile, isHovered, isReduced)}>
                    <span style={styles.name(isMobile)}>{p.name}</span>
                    {p.domain && <span style={styles.domain}>{p.domain}</span>}
                </span>
                <span style={styles.sub}>
                    {isMobile && <span>{p.year} · </span>}
                    <span style={styles.subKind}>{p.kind}</span>
                    {' · '}
                    {p.role}
                </span>
            </span>
            {!isMobile && <span style={styles.stack}>{p.stack.join(' · ')}</span>}
        </>
    );

    const hoverProps = (p: Project) =>
        canHover
            ? {
                  onPointerEnter: () => setHoveredRowId(p.id),
                  onPointerLeave: () => setHoveredRowId(null),
              }
            : {};

    const renderRow = (p: Project) => {
        const isHovered = hoveredRowId === p.id;

        if (p.links.length === 1) {
            const link = p.links[0];
            return (
                <li key={p.id}>
                    <a
                        className="pj-row"
                        style={styles.row(isMobile, isHovered, true)}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name} — ${t(`projectsPage.links.${link.type}`)} (${newTab})`}
                        {...hoverProps(p)}
                    >
                        {renderBody(p, isHovered)}
                        <span style={styles.actions(isMobile, false)}>
                            <span style={styles.visit(isMobile)}>
                                {!isMobile && <span>{t(`projectsPage.links.${link.type}`)}</span>}
                                <Arrow active={isHovered} reduceMotion={isReduced} />
                            </span>
                        </span>
                    </a>
                </li>
            );
        }

        return (
            <li key={p.id}>
                <div
                    className="pj-row"
                    style={styles.row(isMobile, isHovered, false)}
                    {...hoverProps(p)}
                >
                    {renderBody(p, isHovered)}
                    <span style={styles.actions(isMobile, true)}>
                        {p.links.map((link) => {
                            const storeKey = `${p.id}-${link.type}`;
                            const storeHovered = hoveredStoreKey === storeKey;
                            return (
                                <a
                                    key={link.type}
                                    style={styles.storeBtn(storeHovered)}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${p.name} — ${t(`projectsPage.links.${link.type}`)} (${newTab})`}
                                    onPointerEnter={() => setHoveredStoreKey(storeKey)}
                                    onPointerLeave={() => setHoveredStoreKey(null)}
                                >
                                    {t(`projectsPage.links.${link.type}`)}
                                    <Arrow active={storeHovered} reduceMotion={isReduced} />
                                </a>
                            );
                        })}
                    </span>
                </div>
            </li>
        );
    };

    const previewSrc = projectImageUrl(activeProject?.image);

    return (
        <section style={styles.page} onPointerMove={canHover ? handlePointerMove : undefined}>
            <header>
                <p style={styles.meta}>
                    <span style={styles.metaLive}>
                        <span style={styles.liveDot} aria-hidden="true" />
                        {String(total).padStart(2, '0')} {t('projectsPage.live').toLowerCase()}
                    </span>
                    <span>{t('projectsPage.eyebrow')}</span>
                    <span>{yearRange}</span>
                </p>
                <h1 style={styles.title}>{t('projectsPage.title')}</h1>
                <p style={styles.intro}>{t('projectsPage.intro')}</p>
            </header>

            {groups.map((group) => (
                <section key={group.category} style={styles.section} aria-labelledby={`pj-${group.category}`}>
                    <div style={styles.sectionHead(isMobile)}>
                        <span style={styles.sectionIndex}>{group.index}</span>
                        <h2 style={styles.sectionTitle} id={`pj-${group.category}`}>
                            {t(`projectsPage.sections.${group.category}`)}
                        </h2>
                        <span style={styles.sectionCount}>({String(group.items.length).padStart(2, '0')})</span>
                    </div>
                    <ul style={styles.list}>{group.items.map(renderRow)}</ul>
                </section>
            ))}

            {canHover && (
                <motion.div
                    style={{ ...styles.previewContainer, x: previewX, y: previewY }}
                    aria-hidden="true"
                >
                    <AnimatePresence>
                        {previewSrc && activeProject && (
                            <motion.figure
                                key={activeProject.id}
                                style={{
                                    ...styles.previewFrame,
                                    translateX: flip ? 'calc(-100% - 24px)' : '24px',
                                    translateY: '-50%',
                                }}
                                initial={isReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={isReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                                transition={{ duration: 0.18, ease: [0.2, 0.7, 0.2, 1] }}
                            >
                                <img src={previewSrc} alt="" style={styles.previewImg} />
                            </motion.figure>
                        )}
                    </AnimatePresence>
                </motion.div>
            )}
        </section>
    );
};

export default Projects;
