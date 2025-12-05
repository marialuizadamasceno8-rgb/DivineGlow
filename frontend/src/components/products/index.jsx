import { useRef } from "react";
import "./style.css";
import star from '../../assets/images/star.svg';
import img1 from '../../assets/images/baseClara.svg';
import img2 from '../../assets/images/shampooCondionador.svg';
import img3 from '../../assets/images/Paleta de Sombras.svg';
import img4 from '../../assets/images/Corretivo_claro.svg';
import img5 from '../../assets/images/Gloss_roxo.svg';
import img6 from '../../assets/images/creme_facial.svg';
import img7 from '../../assets/images/kit_cilios.svg';
import img8 from '../../assets/images/lapis_duo.svg';
import img9 from '../../assets/images/serum_facial.svg';
import img10 from '../../assets/images/glitter_star.svg';


export default function BestSellers() {
  const carouselRef = useRef(null);

  const scrollLeft = () => {
    carouselRef.current.scrollBy({
      left: -320,
      behavior: "smooth"
    });
  };

  const scrollRight = () => {
    carouselRef.current.scrollBy({
      left: 320,
      behavior: "smooth"
    });
  };

  const produtos = [
    {
      id: 1,
      nome: "BASE LÍQUIDA DIVINE GLOW",
      preco: "R$ 99,90",
      descricao: "cobertura leve, acabamento radiante.",
      imagem: img1,
    },
    {
      id: 2,
      nome: "SHAMPOO E CONDICIONADOR DIVINE GLOW",
      preco: "R$ 79,90",
      descricao: "Hidratação profunda para cabelos luminosos.",
      imagem: img2,
    },
    {
      id: 3,
      nome: "PALETA MULTICOLOR DIVINE GLOW",
      preco: "R$ 79,90",
      descricao: "Cores intensas, fácil aplicação e acabamento radiante.",
      imagem: img3,
    },
    {
      id: 4,
      nome: "CORRETIVO LÍQUIDO DIVINE GLOW",
      preco: "R$ 89,90",
      descricao: "Corrige, ilumina e uniformiza a pele.",
      imagem: img4,
    },
    {
      id: 5,
      nome: " BATOM LÍQUIDO DIVINE GLOW ",
      preco: "R$ 49,90",
      descricao: "Cor vibrante, alta fixação e brilho elegante.",
      imagem: img5,
    },
    {
      id: 6,
      nome: "CREME FACIAL DIVINE GLOW",
      preco: "R$ 69,90",
      descricao: "Nutrição intensa para uma pele radiante.",
      imagem: img6,
    },
    {
      id: 7,
      nome: "KIT CÍLIOS DIVINE GLOW",
      preco: "R$ 39,90",
      descricao: "Volume marcante com acabamento natural.",
      imagem: img7,
    },
    {
      id: 8,
      nome: "LÁPIS DUO DIVINE GLOW",
      preco: "R$ 34,90",
      descricao: "Delineado preciso com cores intensas.",
      imagem: img8,
    },
    {
      id: 9,
      nome: "SÉRUM FACIAL DIVINE GLOW",
      preco: "R$ 69,90",
      descricao: "Pele macia, fresca e radiante.",
      imagem: img9,
    },
    {
      id: 10,
      nome: "GLITTER STAR DUST DIVINE GLOW",
      preco: "R$ 49,90",
      descricao: "Brilho fino e intenso para qualquer look.",
      imagem: img10,
    },

  ];

  return (
    <section className="best-container">

      <h2 className="best-title">MAIS VENDIDOS</h2>

      <div className="carousel-wrapper">
        <button className="arrow left" onClick={scrollLeft}>{"<"}</button>

        <div className="carousel" ref={carouselRef}>
          {produtos.map((produto) => (
            <div className="card" key={produto.id}>
              <img src={produto.imagem} className="card-img" />

              <div className="card-info">
                <p className="rating">⭐⭐⭐⭐☆</p>
                <h3 className="card-title">{produto.nome}</h3>
                <p className="card-desc">{produto.descricao}</p>
                <span className="price">{produto.preco}</span>
              </div>
            </div>
          ))}
        </div>

        <button className="arrow right" onClick={scrollRight}>{">"}</button>
      </div>

      <button className="button-products">Ver Produtos</button>
    </section>
  );
}
