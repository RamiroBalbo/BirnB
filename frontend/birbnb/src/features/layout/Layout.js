import { Outlet } from "react-router";
import { Header } from "../../components/header/Header";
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