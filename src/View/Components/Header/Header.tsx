import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Headerstyle } from "./HeaderStyle";
import { DotGrid } from "../Dot";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { HeaderNav } from "./HeaderData";
import { useTranslation } from "react-i18next";
import { t as themeTokens } from "../../DesignSystem/token";
import { useMediaQuery } from "../../../ViewModel/useMediaQuery";

const LANGUAGES = [
    { code: "en", flag: "🇺🇸", label: "English" },
    { code: "vi", flag: "🇻🇳", label: "Tiếng Việt" },
];

const GlobeIcon = () => (
    <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
);

const ChevronIcon = ({ open }: { open: boolean }) => (
    <svg
        width="11"
        height="11"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        style={{
            transition: "transform 0.25s ease",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
        }}
    >
        <polyline points="6 9 12 15 18 9" />
    </svg>
);

const CheckIcon = () => (
    <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

const Header = () => {
    const { t, i18n } = useTranslation();
    const isMobile = useMediaQuery("(max-width: 768px)");
    const location = useLocation();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [gridHover, setGridHover] = useState(false);
    const [langOpen, setLangOpen] = useState(false);
    const [langHover, setLangHover] = useState<string | null>(null);
    const [hoveredNav, setHoveredNav] = useState<string | null>(null);
    const [contactHover, setContactHover] = useState(false);
    const langRef = useRef<HTMLDivElement>(null);

    const faqPath = "/about#FAQ";

    const handleFaqClick = (e: React.MouseEvent) => {
        e.preventDefault();
        if (location.pathname.toLowerCase() === "/about") {
            document.getElementById("FAQ")?.scrollIntoView({ behavior: "smooth" });
        } else {
            navigate(faqPath);
            setTimeout(() => {
                document.getElementById("FAQ")?.scrollIntoView({ behavior: "smooth" });
            }, 300);
        }
        setOpen(false);
    };

    // Close lang popup on outside click
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (langRef.current && !langRef.current.contains(e.target as Node)) {
                setLangOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const currentLang = LANGUAGES.find((l) => l.code === i18n.language) ?? LANGUAGES[0];

    return (
        <motion.header
            className="header"
            style={{
                ...Headerstyle.HeaderWrapper,
                ...(isMobile ? Headerstyle.HeaderWrapperMobile : {})
            }}
            layout
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
            <Link to="/" style={Headerstyle.LogoLink} aria-label="Home">
                <motion.div layout style={Headerstyle.LogoContainer}>
                    <img
                        src="https://ik.imagekit.io/gw4av6kyj/New%20Folder/logo.png"
                        alt="Huy Le Logo"
                        style={Headerstyle.LogoImg}
                    />
                </motion.div>
            </Link>

            <AnimatePresence mode="popLayout">
                {open && (
                    <motion.nav
                        aria-label="Primary navigation"
                        className="containerText"
                        layout
                        style={{
                            ...Headerstyle.ContainerText,
                            ...(isMobile ? Headerstyle.ContainerTextMobile : {})
                        }}
                        initial={{ opacity: 0, filter: "blur(8px)", y: isMobile ? -8 : 0 }}
                        animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                        exit={{ opacity: 0, filter: "blur(8px)", y: isMobile ? -8 : 0 }}
                        transition={{ duration: 0.25 }}
                    >
                        <div style={{
                            ...Headerstyle.NavListWrapper,
                            ...(isMobile ? Headerstyle.NavListWrapperMobile : {})
                        }}>
                            {HeaderNav.map((item) => {
                                const isCurrent = location.pathname.toLowerCase() === item.path.toLowerCase();
                                const isHover = hoveredNav === item.key;
                                return (
                                    <Link
                                        to={item.path}
                                        key={item.key}
                                        style={{
                                            ...Headerstyle.NavLink,
                                            color: isCurrent
                                                ? themeTokens.ink
                                                : isHover
                                                    ? themeTokens.ink
                                                    : themeTokens.inkMid,
                                            fontWeight: isCurrent ? 600 : 500,
                                        }}
                                        onClick={() => setOpen(false)}
                                        onMouseEnter={() => setHoveredNav(item.key)}
                                        onMouseLeave={() => setHoveredNav(null)}
                                    >
                                        {t(`nav.${item.key}`)}
                                    </Link>
                                );
                            })}
                            <a
                                href={faqPath}
                                style={{
                                    ...Headerstyle.NavLink,
                                    color: hoveredNav === "faq" ? themeTokens.ink : themeTokens.inkMid,
                                }}
                                onClick={handleFaqClick}
                                onMouseEnter={() => setHoveredNav("faq")}
                                onMouseLeave={() => setHoveredNav(null)}
                            >
                                {t("nav.faq")}
                            </a>
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>

            <motion.div layout className="dot" style={Headerstyle.ContainerButton}>
                {/* ── Language Switcher ── */}
                <div ref={langRef} style={Headerstyle.LangWrapper}>
                    <button
                        type="button"
                        style={{
                            ...Headerstyle.LangButton,
                            ...(isMobile ? Headerstyle.LangButtonMobile : {}),
                            ...(langOpen
                                ? {
                                    borderColor: themeTokens.accentMid,
                                    backgroundColor: themeTokens.accentLight,
                                    color: themeTokens.accent,
                                }
                                : {}),
                        }}
                        onClick={() => setLangOpen((v) => !v)}
                        aria-label="Switch language"
                        aria-expanded={langOpen}
                    >
                        <GlobeIcon />
                        {!isMobile && <span>{currentLang.code.toUpperCase()}</span>}
                        <ChevronIcon open={langOpen} />
                    </button>

                    <AnimatePresence>
                        {langOpen && (
                            <motion.div
                                style={Headerstyle.LangPopup}
                                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                                transition={{ duration: 0.18, ease: "easeOut" }}
                            >
                                <div style={Headerstyle.LangPopupHeader}>
                                    {t("lang.label")}
                                </div>
                                {LANGUAGES.map((lang) => {
                                    const isActive = i18n.language === lang.code;
                                    const isHovered = langHover === lang.code;
                                    return (
                                        <button
                                            key={lang.code}
                                            type="button"
                                            style={{
                                                ...(isActive
                                                    ? Headerstyle.LangOptionActive
                                                    : Headerstyle.LangOption),
                                                ...(isHovered && !isActive
                                                    ? {
                                                        backgroundColor: themeTokens.paperSubtle,
                                                        color: themeTokens.ink,
                                                    }
                                                    : {}),
                                            }}
                                            onClick={() => {
                                                i18n.changeLanguage(lang.code);
                                                setLangOpen(false);
                                            }}
                                            onMouseEnter={() => setLangHover(lang.code)}
                                            onMouseLeave={() => setLangHover(null)}
                                        >
                                            <span style={{ fontSize: "17px", lineHeight: 1 }}>
                                                {lang.flag}
                                            </span>
                                            <span style={{ flex: 1 }}>{lang.label}</span>
                                            {isActive && <CheckIcon />}
                                        </button>
                                    );
                                })}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* ── Contact Pill Link ── */}
                <Link
                    to="/contact"
                    style={{
                        ...Headerstyle.ButtonContact,
                        ...(isMobile ? Headerstyle.ButtonContactMobile : {}),
                        backgroundColor: contactHover ? themeTokens.inkSoft : themeTokens.ink,
                    }}
                    onMouseEnter={() => setContactHover(true)}
                    onMouseLeave={() => setContactHover(false)}
                >
                    {t("nav.contact")}
                </Link>

                {/* ── Dot Grid Toggle ── */}
                <button
                    type="button"
                    className="buttonDot"
                    aria-label="Toggle navigation menu"
                    aria-expanded={open}
                    style={Headerstyle.ButtonDot}
                    onClick={() => setOpen(!open)}
                    onMouseEnter={() => setGridHover(true)}
                    onMouseLeave={() => setGridHover(false)}
                >
                    <DotGrid hovered={gridHover} open={open} />
                </button>
            </motion.div>
        </motion.header>
    );
};

export default Header;
