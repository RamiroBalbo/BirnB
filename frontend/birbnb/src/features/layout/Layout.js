import { Outlet } from "react-router";
import { Header } from "../../components/header/Header";

const Layout = () => {
    return(
        <>
          <Header username="Alumno/a de DDSO"></Header>
          <Outlet />
        </>
    )
}

export default Layout;