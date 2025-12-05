import Footer from "../../components/Footer"
import Header from "../../components/layout/header"
import TopBar from "../../components/TopBar"
import Products from "../../components/products"
import Discount from "../../components/Discount"
import CurvedLoop from "../../components/curvedLoop"
import Lancamentos from "../../components/lancamentos"

export const Home = () => {
    return (
        <>
            <CurvedLoop marqueeText=" Use o cupom GLOW10 e ganhe 10% OFF em toda loja! ✦" />
            <Header />
            <TopBar />
            <Products />
            <Discount />
            <Lancamentos />
            <Footer />
        </>
    )
}