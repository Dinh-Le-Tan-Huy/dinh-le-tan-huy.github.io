import { useEffect, useMemo, useState, type PointerEvent } from 'react';
import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export type ProjectCategory = 'web' | 'mobile' | 'portfolio';
export type ProjectLinkType = 'site' | 'appStore' | 'googlePlay' | 'github';

export interface ProjectLink {
    type: ProjectLinkType;
    url: string;
}

export interface Project {
    id: string;
    name: string;
    category: ProjectCategory;
    kind: string;
    role: string;
    year: number;
    domain?: string;
    stack: string[];
    image?: string;
    links: ProjectLink[];
}

export interface ProjectGroup {
    category: ProjectCategory;
    index: string;
    items: Project[];
}

const PROJECT_CATEGORIES: ProjectCategory[] = ['web', 'mobile', 'portfolio'];
const HOVER_QUERY = '(hover: hover) and (pointer: fine)';
const MOBILE_QUERY = '(max-width: 760px)';

export const projectImageUrl = (file?: string) =>
    file ? `${import.meta.env.BASE_URL}projects/${file}` : undefined;

export const useProjects = () => {
    const { t } = useTranslation();

    const rawItems = t('projectsPage.items', { returnObjects: true });
    const projects = useMemo<Project[]>(
        () => (Array.isArray(rawItems) ? (rawItems as Project[]) : []),
        [rawItems]
    );

    const groups: ProjectGroup[] = useMemo(
        () =>
            PROJECT_CATEGORIES.map((category, i) => ({
                category,
                index: String(i + 1).padStart(2, '0'),
                items: projects
                    .filter((p) => p.category === category)
                    .sort((a, b) => b.year - a.year),
            })).filter((g) => g.items.length > 0),
        [projects]
    );

    const yearRange = useMemo(() => {
        if (projects.length === 0) return '';
        const years = projects.map((p) => p.year);
        const min = Math.min(...years);
        const max = Math.max(...years);
        return min === max ? `${min}` : `${min} — ${max}`;
    }, [projects]);

    const [canHover, setCanHover] = useState(
        () => typeof window !== 'undefined' && window.matchMedia(HOVER_QUERY).matches
    );
    const [isMobile, setIsMobile] = useState(
        () => typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches
    );

    useEffect(() => {
        const hoverMq = window.matchMedia(HOVER_QUERY);
        const mobileMq = window.matchMedia(MOBILE_QUERY);
        const onHoverChange = () => setCanHover(hoverMq.matches);
        const onMobileChange = () => setIsMobile(mobileMq.matches);
        hoverMq.addEventListener('change', onHoverChange);
        mobileMq.addEventListener('change', onMobileChange);
        return () => {
            hoverMq.removeEventListener('change', onHoverChange);
            mobileMq.removeEventListener('change', onMobileChange);
        };
    }, []);

    // Warm the cache so the hover preview appears instantly.
    useEffect(() => {
        if (!canHover) return;
        projects.forEach((p) => {
            const src = projectImageUrl(p.image);
            if (src) new Image().src = src;
        });
    }, [canHover, projects]);

    const [hoveredRowId, setHoveredRowId] = useState<string | null>(null);
    const [hoveredStoreKey, setHoveredStoreKey] = useState<string | null>(null);

    const activeProject = useMemo(
        () => projects.find((p) => p.id === hoveredRowId && p.image) ?? null,
        [hoveredRowId, projects]
    );

    const reduceMotion = useReducedMotion();
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const spring = reduceMotion
        ? { stiffness: 2000, damping: 100, mass: 0.1 }
        : { stiffness: 320, damping: 32, mass: 0.6 };
    const previewX = useSpring(mouseX, spring);
    const previewY = useSpring(mouseY, spring);

    const [flip, setFlip] = useState(false);

    const handlePointerMove = (e: PointerEvent) => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
        const shouldFlip = e.clientX > window.innerWidth - 380;
        if (shouldFlip !== flip) setFlip(shouldFlip);
    };

    return {
        t,
        groups,
        total: projects.length,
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
    };
};
