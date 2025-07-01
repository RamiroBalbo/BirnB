import { Outlet } from "react-router";
import { Header } from "../../components/header/HeaderYaAutenticado";
import Footer from "../../components/footer/Footer";

const Layout = () => {
    return(
        <>
          <Header></Header>
          <Outlet />
          <Footer/>
        </>
    )
}

export default Layout;