import { useState } from "react";
import { styles } from "./FooterStyle";
import { useMediaQuery } from "../../../ViewModel/useMediaQuery";

const links = [
    { label: 'Email', href: 'mailto:t.huy030826@gmail.com', external: false },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tan-huy-673408342/', external: true },
    { label: 'GitHub', href: 'https://github.com/Dinh-Le-Tan-Huy', external: true },
    { label: 'Instagram', href: 'https://www.instagram.com/t.huy0308/', external: true },
    { label: 'Facebook', href: 'https://www.facebook.com/HuyLe0326/', external: true },
];

const Footer = () => {
    const isMobile = useMediaQuery('(max-width: 768px)');
    const [hovered, setHovered] = useState<string | null>(null);

    return (
        <footer style={styles.footer}>
            <div style={styles.inner}>
                <div style={styles.topRow(isMobile)}>
                    <div style={styles.brandGroup}>
                        <h2 style={styles.name}>Huy Lê</h2>
                        <p style={styles.role}>Full-stack Web &amp; Mobile Developer</p>
                    </div>
                    <nav aria-label="Social links" style={styles.linkList(isMobile)}>
                        {links.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                target={link.external ? '_blank' : undefined}
                                rel={link.external ? 'noopener noreferrer' : undefined}
                                style={styles.link(hovered === link.label)}
                                onMouseEnter={() => setHovered(link.label)}
                                onMouseLeave={() => setHovered(null)}
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>
                </div>
                <hr style={styles.divider} />
                <div style={styles.bottomRow}>
                    <p style={styles.copyright}>© {new Date().getFullYear()} Huy Lê. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
