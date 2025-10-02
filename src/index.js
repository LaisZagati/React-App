import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Search from "./Search";

import "./App.css";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <div className="App">
      <div>
        <h1>Weather App</h1>
        <Search />
      </div>
      <footer>
        <a href="https://github.com/LaisZagati/React-App">Hosted on Github</a>
      </footer>
    </div>
  </StrictMode>
);
