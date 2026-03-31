import { FaTwitter, FaYoutube, FaFacebookF } from "react-icons/fa";

function Footer() {
  return (
    <>
      <footer className="footer-container">
        <div className="footer-content">
          <div className="footer-text">
          <div className="footer-links">
            <a href="#">About us</a>
            <a href="#">Contact</a>
            <a href="#">Jobs</a>
            <a href="#">Press kit</a>
          </div>

          <div className="footer-socials">
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            <FaTwitter size={24} />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer">
            <FaYoutube size={24} />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <FaFacebookF size={22} />
          </a>
          </div>
          <p className="footer-copyright">
            Copyright © 2026 - All right reserved by private Industries Ltd
          </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
