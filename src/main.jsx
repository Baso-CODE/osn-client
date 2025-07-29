import ReactDOM from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
// import { DataProvider } from "./context/ReactContext.jsx";
import "./index.css";
import { Provider } from "react-redux";
import { store } from "./lib/store.js";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <BrowserRouter>
      {/* <React.StrictMode> */}
      <HelmetProvider>
        {/* <DataProvider> */}
        <App />
        {/* </DataProvider> */}
      </HelmetProvider>
      {/* </React.StrictMode> */}
    </BrowserRouter>
  </Provider>
);
