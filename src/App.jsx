import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Comments from "./paths/comments";
import History from "./paths/history";
import Description from "./paths/description";
import Statistics from "./paths/statistics";
import SpiceCard from "./components/SpiceCard";
import Navbar from "./components/Navbar";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { ColorModeContext, useMode } from "./theme";
import "./App.css";

function App() {
  const [theme, colorMode] = useMode();

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <div className="app">
            {/* ✅ Navbar is always visible */}
            <Navbar />

            <main className="content">
              <Routes>
                {/* ✅ Homepage route — shows your SpiceCards */}
                <Route
                  path="/"
                  element={
                    <div className="wide-Rectangle">
                      <SpiceCard
                        image="/celery.jpeg"
                        title="Celery"
                        description="It is commonly eaten raw in salads, dipped in sauces, or cooked in soups, adding a mild flavor and crunch."
                      />
                      <SpiceCard
                        image="/cinnamon.jpg"
                        title="Cinnamon"
                        description="A warm, aromatic spice obtained from the inner bark of certain trees. Used in both sweet and savory dishes."
                      />
                      <SpiceCard
                        image="/pepper.jpg"
                        title="Pepper"
                        description="Adds a sharp, spicy flavor to food. One of the most widely used spices in the world."
                      />
                      <SpiceCard
                        image="/ginger.jpeg"
                        title="Ginger"
                        description="A pungent root used in cooking and medicine for its distinctive aroma and flavor."
                      />
                    </div>
                  }
                />

                {/* ✅ Other pages */}
                <Route path="/statistics" element={<Statistics />} />
                <Route path="/description" element={<Description />} />
                <Route path="/history" element={<History />} />
                <Route path="/comments" element={<Comments />} />
              </Routes>
            </main>
          </div>
        </Router>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;
