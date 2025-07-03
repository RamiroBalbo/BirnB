import { Outlet } from "react-router";
import { Header } from "../../components/header/HeaderAnfitrion";
import Footer from "../../components/footer/Footer";

const LayoutAnfitrion = () => {
    return (
        <>
            <Header/>
            <Outlet/>
            <Footer/>
        </>
    )
}

export default LayoutAnfitrion