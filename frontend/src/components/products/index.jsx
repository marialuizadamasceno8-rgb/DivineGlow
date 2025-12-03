import { useRef } from "react";
import "./style.css";
import img2 from '../../assets/images/shampoo_condionador.svg';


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
      imagem:"",
    },
    {
      id: 2,
      nome: "SHAMPOO E CONDICIONADOR DIVINE GLOW",
      preco: "R$ 59,90",
      descricao: "cobertura leve, acabamento radiante.",
      imagem: img2,
    },
    {
      id: 3,
      nome: "CORRETIVO LÍQUIDO DIVINE GLOW",
      preco: "R$ 59,90",
      descricao: "cobertura leve, acabamento radiante.",
      imagem: "/src/assets/images/produtos/corretivo.png",
    },
    {
      id: 4,
      nome: "CORRETIVO LÍQUIDO DIVINE GLOW",
      preco: "R$ 59,90",
      descricao: "cobertura leve, acabamento radiante.",
      imagem: "/src/assets/images/produtos/corretivo.png",
    },
    {
      id: 5,
      nome: "CORRETIVO LÍQUIDO DIVINE GLOW",
      preco: "R$ 59,90",
      descricao: "cobertura leve, acabamento radiante.",
      imagem: "/src/assets/images/produtos/corretivo.png",
    },
    {
      id: 6,
      nome: "CORRETIVO LÍQUIDO DIVINE GLOW",
      preco: "R$ 59,90",
      descricao: "cobertura leve, acabamento radiante.",
      imagem: "/src/assets/images/produtos/corretivo.png",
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
