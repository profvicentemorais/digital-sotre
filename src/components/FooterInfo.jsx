import { Link } from 'react-router-dom';
import { isExternalUrl, sanitizeUrl } from '../utils/security';

const FooterInfo = ({ title, informations = [] }) => {
  return (
    <div className="ds-footer-col">
      <h3 className="ds-footer-col-title">{title}</h3>
      <ul className="ds-footer-list">
        {informations.map((item, index) => {
          const safeHref = sanitizeUrl(item.link, '/');
          const external = isExternalUrl(safeHref);

          return (
            <li key={`${item.text}-${index}`}>
              {external ? (
                <a
                  href={safeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-footer-link"
                >
                  {item.text}
                </a>
              ) : (
                <Link to={safeHref} className="ds-footer-link">
                  {item.text}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default FooterInfo;
