import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import { Footer, Navbar } from "./components";
import { ThemeProvider } from "./context/ThemeContext";
import { About, Contact, Home, Projects } from "./pages";

const App = () => {
  return (
    <ThemeProvider>
      <main className='bg-slate-300/20 dark:bg-slate-950 min-h-screen'>
        <Router>
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route
              path='/*'
              element={
                <>
                  <Routes>
                    <Route path='/about' element={<About />} />
                    <Route path='/projects' element={<Projects />} />
                    <Route path='/contact' element={<Contact />} />
                  </Routes>
                  <Footer />
                </>
              }
            />
          </Routes>
        </Router>
      </main>
    </ThemeProvider>
  );
};

export default App;
