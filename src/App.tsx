import { Outlet } from "react-router";
import { Footer } from "./components/Footer/Footer";
import { MenuBar } from "./components/MenuBar/MenuBar";
import { MenuBarProvider } from "./components/MenuBar/MenuBarProvider";
import { ThemeProvider } from "./components/Theme/ThemeProvider";
import { AppProvider } from "./components/App/AppProvider";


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
