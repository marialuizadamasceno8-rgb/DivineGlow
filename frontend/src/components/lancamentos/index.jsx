import "./style.css";

import Produtos from '../../assets/images/produtos.svg'
import img1 from "../../assets/images/corretivo_medio.svg";
import img2 from "../../assets/images/corretivo_claro.svg";
import img3 from "../../assets/images/corretivo_escuro.svg";

export default function Lancamentos() {
    const cards = [
        {
            id: 1,
            nome: "CORRETIVO LÍQUIDO MÉDIO",
            descricao: "Corrige, ilumina e uniformiza a pele.",
            preco: "R$ 89,90",
            imagem: img1
        },
        {
            id: 2,
            nome: "CORRETIVO LÍQUIDO CLARO",
            descricao: "Corrige, ilumina e uniformiza a pele.",
            preco: "R$ 89,90",
            imagem: img2
        },
        {
            id: 3,
            nome: "CORRETIVO LÍQUIDO ESCURO",
            descricao: "Corrige, ilumina e uniformiza a pele.",
            preco: "R$ 89,90",
            imagem: img3
        }
    ];

    return (
        <section className="lanc-container">

            <img src={Produtos} alt="" className="img-lanc-container" />

            <div className="container-lanc-cards">
                <h2 className="lanc-title">ÚLTIMOS LANÇAMENTOS</h2>
                <div className="lanc-grid">
                    {cards.map((item) => (
                        <div className="lanc-card" key={item.id}>

                            {/* imagem */}
                            <div className="lanc-img-wrapper">
                                <img src={item.imagem} className="lanc-img" alt={item.nome} />
                            </div>

                            {/* estrelas */}
                            <div className="stars">⭐⭐⭐⭐☆</div>

                            {/* nome */}
                            <h3 className="lanc-nome">{item.nome}</h3>

                            {/* descrição */}
                            <p className="lanc-desc">{item.descricao}</p>

                            {/* preço */}
                            <span className="lanc-preco">{item.preco}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
