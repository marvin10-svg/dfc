import { Link } from 'react-router-dom'
import '../styles/footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              <div className="logo-icon">B</div>
              <span>BANTOU</span>
            </div>
            <p className="footer-about">
              L'innovation africaine au service du monde. <br />
              Plateforme de financement participatif pour les projets africains.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="social-link"><i className="fab fa-twitter"></i></a>
              <a href="#" className="social-link"><i className="fab fa-instagram"></i></a>
              <a href="#" className="social-link"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>

          <div>
            <h4 className="footer-links-title">Explorer</h4>
            <div className="footer-links-list">
              <Link to="/">Accueil</Link>
              <Link to="/?category=art">Art</Link>
              <Link to="/?category=tech">Technologie</Link>
              <Link to="/?category=film">Cinéma</Link>
              <Link to="/?category=music">Musique</Link>
            </div>
          </div>

          <div>
            <h4 className="footer-links-title">Ressources</h4>
            <div className="footer-links-list">
              <a href="#">Comment ça marche</a>
              <a href="#">FAQ</a>
              <a href="#">Blog</a>
              <a href="#">Centre d'aide</a>
            </div>
          </div>

          <div>
            <h4 className="footer-links-title">Légal</h4>
            <div className="footer-links-list">
              <a href="#">Conditions d'utilisation</a>
              <a href="#">Politique de confidentialité</a>
              <a href="#">Mentions légales</a>
              <a href="#">CGV</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} BANTOU. Tous droits réservés.
        </div>
      </div>
    </footer>
  )
}
