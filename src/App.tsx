import { Outlet } from "react-router";
import { Footer } from "./components/Footer";
import { MenuBar } from "./components/MenuBar";
import { MenuBarProvider } from "./components/MenuBar/Provider";
import { ThemeProvider } from "./components/Theme/Provider";
import { AppProvider } from "./components/App/Provider";


function App() {

  return <AppProvider>
    <ThemeProvider>
      <MenuBarProvider>

        <MenuBar />

        <Outlet />

        <Footer />

      </MenuBarProvider>
    </ThemeProvider>
  </AppProvider>
}

export default App;
