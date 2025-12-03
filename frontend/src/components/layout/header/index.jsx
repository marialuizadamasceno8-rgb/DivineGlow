import react from "react";
import Logo from "../../../assets/images/logo.svg";
import Localizacao from "../../../assets/images/localizacao.svg";
import Usuario from "../../../assets/images/usuario.svg";
import Pesquisa from "../../../assets/images/pesquisa.svg";
import fundo from "../../../assets/images/fundo.svg";


import "./style.css";


function Header() {
  return (
    <div className="banner-header">
      <header>

        <div className="header-centro">
          <div className="logo">
            <img src={Logo} alt="logo" />
          </div>
        </div>

        <div className="header-total">
          <div className="pesquisa-container">
            <input
              className="pesquisa"
              type="text"
              placeholder="O que você procura hoje?..." />

          </div>


          <nav className="nav-header">
            <ul className="list-style">
              <li><a href="#">Olhos</a></li>
              <li><a href="#">Pele</a></li>
              <li><a href="#">Lábios</a></li>
              <li><a href="#">Cabelos</a></li>
            </ul>
          </nav>

          <div className="localizacao">
            <img src={Localizacao} alt="localização" />
            <p>
              Encontre nossa<br />
              <span>Loja</span>
            </p>
          </div>

          <div className="usuario">
            <img src={Usuario} alt="usuário" />
            <p>
              Olá!, acesse<br />
              <span>Minha conta</span>
            </p>
          </div>
        </div>

      </header>


    </div>
  )
}

export default Header