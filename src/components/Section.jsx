import { Link } from 'react-router-dom';
import { isExternalUrl, sanitizeUrl } from '../utils/security';
import './Section.css';

const Section = ({ title, titleAlign = 'left', link, children }) => {
  const safeHref = link?.href ? sanitizeUrl(link.href, '/produtos') : null;
  const external = safeHref ? isExternalUrl(safeHref) : false;

  return (
    <section className="ds-section">
      <div className={`ds-section-header ds-section-header--${titleAlign}`}>
        <h2 className="ds-section-title">{title}</h2>

        {link && safeHref && (
          external ? (
            <a
              href={safeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="ds-section-link"
            >
              {link.text}
            </a>
          ) : (
            <Link to={safeHref} className="ds-section-link">
              {link.text}
            </Link>
          )
        )}
      </div>

      <div className="ds-section-content">{children}</div>
    </section>
  );
};

export default Section;
