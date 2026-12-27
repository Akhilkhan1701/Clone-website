import MultipleTabs from "./pages/more/MultipleTabs";
import Autocomplete from "./pages/more/Autocomplete";
import Images from "./pages/more/Images";
import Tooltip from "./pages/more/Tooltips";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Home from "./pages/Home";

import EmployeeCreate from "./pages/employee/EmployeeCreate";
import EmployeeSearch from "./pages/employee/EmployeeSearch";

import Menu from "./pages/more/Menu";
import Settings from "./pages/Settings";
import Slider from "./pages/more/Slider";
import Popup from "./pages/more/Popups";
import CollapsibleContent from "./pages/more/CollapsibleContent";
import Links from "./pages/more/Links";
import Iframe from "./pages/more/iFrames";
import CssProperties from "./pages/more/CSSProperties";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/home" element={<Home />} />

        <Route
          path="/employee/create"
          element={<EmployeeCreate />}
        />

        <Route
          path="/employee/search"
          element={<EmployeeSearch />}
        />

        <Route
          path="/more"
          element={<Navigate to="/more/menu" replace />}
        />

          <Route
          path="/more/multiple-tabs"
          element={<MultipleTabs />}
          />
        <Route
          path="/more/menu"
          element={<Menu />}
        />

        <Route
          path="/more/autocomplete"
          element={<Autocomplete />}
        />
        <Route
          path="/more/collapsiblecontent"
          element={<CollapsibleContent />}
        />
          <Route
            path="/more/images"
            element={<Images />}
          />
        <Route
          path="/more/slider"
          element={<Slider />}
        />
        <Route
          path="/more/tooltips"
          element={<Tooltip />}
        />
        <Route
          path="/more/popups"
          element={<Popup />}
        />
        <Route
          path="/more/links"
          element={<Links />}
        />
        <Route
          path="/more/cssproperties"
          element={<CssProperties />}
        />
        <Route
          path="/more/iframes"
          element={<Iframe />}
        />


      <Route
          path="/settings"
          element={<Settings />}
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
