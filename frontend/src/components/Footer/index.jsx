import React from "react";
import Instagram from "../../assets/images/instagram.svg";
import Whatsapp from "../../assets/images/whatsapp.svg";
import Twitter from "../../assets/images/twitter.svg";
import Linkedin from "../../assets/images/linkedin.svg";
import Logo from "../../assets/images/logo.svg";
import "./style.css"
 
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-copyright">
        <img src={Logo} alt="logo aurora gastro" />
 
        <div className="copyright">
          <p>Copyright © 2025 Aurora Gastrô.</p>
          <p>Todos os direitos reservados</p>
        </div>
 
        <div className="footer-socials">
          <div className="social-icons">
            <img src={Whatsapp} alt="logo whatsapp" />
          </div>
 
          <div className="social-icons">
            <img src={Instagram} alt="logo instagram" />
          </div>
 
          <div className="social-icons">
            <img src={Linkedin} alt="logo Linkedin" />
          </div>
 
          <div className="social-icons">
            <img src={Twitter} alt="logo Twitter" />
          </div>
        </div>
      </div>
 
      <div className="container-footer-navegation">
        <div className="footer-navegation">
          <h2>Institucional</h2>
          <ul className="content-footer">
            <li><a href="">Sobre a Divine Glow</a></li>
            <li><a href="">Nossa missão</a></li>
            <li><a href="">Sustentabilidade e ética</a></li>
            <li><a href="">Blog / Dicas de beleza</a></li>
          </ul>
        </div>
 
        <div className="footer-navegation">
          <h2>Conecte-se</h2>
          <ul className="content-footer">
            <li><a href="">Instagram</a></li>
            <li><a href="">TikTok</a></li>
            <li><a href="">Pinterest</a></li>
            <li><a href="">Youtube</a></li>
          </ul>
        </div>
 
        <div className="footer-navegation">
          <h2>Atendimento</h2>
          <ul className="content-footer">
            <li><a href="">E-mail: divineglow@gmail.com</a></li>
            <li><a href="">WhatsApp: (11) 99999-9999</a></li>
            <li><a href="">Horário de atendimento: seg. a </a></li>
            <li><a href="">sex. das 9h às 18h</a></li>
          </ul>
        </div>
       
        <div className="footer-navegation">
          <h2>Informações legais</h2>
          <ul className="content-footer">
            <li><a href="">Política de privacidade</a></li>
            <li><a href="">Termos de uso</a></li>
            <li><a href="">Cookies e segurança</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
 
export default Footer;