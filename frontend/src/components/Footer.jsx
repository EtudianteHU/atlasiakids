
import React from "react";
import "./Footer.css";
import hills from "../images/HP7.png";

export default function Footer() {
  return (
    <footer
      className="akFooter"
      style={{ backgroundImage: `url("${hills}")` }}
    >
      <div className="akFooterInner">
        <div className="akCol akBrand">
          <img
            className="akLogo"
            src="https://atlasiakids.com/wp-content/uploads/2025/04/logo-new.png"
            alt="Atlasia Kids"
          />

          <p className="akDesc">
            Atlasia Kids est un magazine divertissant et imprégné de foi, créé
            spécialement pour les jeunes lecteurs.
          </p>

          {/* Réseaux sociaux */}
          <ul
            className="akSocial wt-social-icons left"
            aria-label="Réseaux sociaux"
          >
            {/* Instagram */}
            <li className="instagram">
              <a
                href="https://www.instagram.com/atlasiakidsfr/"
                target="_blank"
                rel="noopener noreferrer"
                className="akSocialLink blob-effect"
                aria-label="Instagram"
              >
                <svg
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>

                <span className="blob-dl-btn__inner">
                  <span className="blob-dl-btn__blobs">
                    <span />
                    <span />
                    <span />
                    <span />
                  </span>
                </span>
              </a>
            </li>

            {/* Facebook */}
            <li className="facebook">
              <a
                href="https://www.facebook.com/share/1L9aGouAWH/"
                target="_blank"
                rel="noopener noreferrer"
                className="akSocialLink blob-effect"
                aria-label="Facebook"
              >
                <svg
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                >
                  <path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v2H6v4h3v9h4v-9h3l1-4h-4V9c0-.7.3-1 1-1z" />
                </svg>

                <span className="blob-dl-btn__inner">
                  <span className="blob-dl-btn__blobs">
                    <span />
                    <span />
                    <span />
                    <span />
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </div>

        <div className="akCol">
          <h4 className="akTitle">Liens Utiles</h4>

          <ul className="akList">
            <li>
              <a className="akLink" href="/About">
                À propos de nous
              </a>
            </li>
            <li>
              <a className="akLink" href="/faq">
                Aide et FAQ
              </a>
            </li>
            <li>
              <a className="akLink" href="/contact">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div className="akCol">
          <h4 className="akTitle">Contactez-Nous</h4>

          <div className="akContact">
            <div className="akLabel">Adresse :</div>
            <div className="akValue">
              7 Rue Pasteur,<br />
              91260 Juvisy-sur-Orge
            </div>

            <div className="akLabel">Téléphone :</div>
            <div className="akValue">+33766700248</div>

            <div className="akLabel">Instagram :</div>
            <div className="akValue">
              <a
         href="https://www.instagram.com/atlasiakids/"
                target="_blank"
                rel="noopener noreferrer"
                className="akLink"
              >
                @atlasiakidsfr
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="akCopy">
        Atlasia Kids © 2026 Tous droits réservés.
      </div>
    </footer>
  );
}
