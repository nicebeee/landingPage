import "./App.scss";
import { BrowserRouter } from "react-router-dom";
import Header from "../src/components/_layout/Header";
import Hero from "../src/components/section/Hero";
import ProjectManagement from "../src/components/section/ProjectManagment";
import WorkTogether from "./components/section/WorkTogether";
import ChooseYourPlan from "./components/section/ChooseYourPlan";
import Footer from "./components/_layout/Footer";

function App() {
  return (
    <BrowserRouter>
      <div className="wrapper">
        <Header />
        <Hero />
        <ProjectManagement />
        <WorkTogether />
        <ChooseYourPlan />
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
