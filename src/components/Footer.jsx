import Logo from './Logo';
import FooterInfo from './FooterInfo';
import facebookIcon from '../assets/facebook.svg';
import instagramIcon from '../assets/instagram.svg';
import twitterIcon from '../assets/twitter.svg';
import './Footer.css';

const infoLinks = [
  { text: 'Sobre Drip Store', link: '/about' },
  { text: 'Segurança', link: '/security' },
  { text: 'Wishlist', link: '/wishlist' },
  { text: 'Blog', link: '/blog' },
  { text: 'Trabalhe conosco', link: '/careers' },
  { text: 'Meus Pedidos', link: '/meus-pedidos' },
];

const categoryLinks = [
  { text: 'Camisetas', link: '/produtos' },
  { text: 'Calças', link: '/produtos' },
  { text: 'Bonés', link: '/produtos' },
  { text: 'Headphones', link: '/produtos' },
  { text: 'Tênis', link: '/produtos' },
];

const contactLinks = [
  { text: 'Av. Santos Dumont, 1510 - 1 andar - Aldeota, Fortaleza - CE, 60150-161', link: '/' },
  { text: '(85) 3051-3411', link: '/' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="ds-footer">
      <div className="container">
        <div className="ds-footer-grid">
          <div className="ds-footer-brand">
            <Logo variant="footer" />
            <p className="ds-footer-desc">
              Loja especializada em calçados esportivos, streetwear e acessórios
              selecionados com entrega rápida para todo o Brasil.
            </p>
            <div className="ds-footer-socials">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <img src={facebookIcon} alt="Facebook" width={20} height={20} />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <img src={instagramIcon} alt="Instagram" width={20} height={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <img src={twitterIcon} alt="Twitter" width={20} height={20} />
              </a>
            </div>
          </div>

          <FooterInfo title="Informação" informations={infoLinks} />
          <FooterInfo title="Categorias" informations={categoryLinks} />
          <FooterInfo title="Contato" informations={contactLinks} />
        </div>

        <hr className="ds-footer-divider" />
        <p className="ds-footer-copy">© {currentYear} Digital Store</p>
      </div>
    </footer>
  );
};

export default Footer;
