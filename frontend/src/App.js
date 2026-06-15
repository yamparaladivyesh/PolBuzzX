import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";

import Home from "./pages/Home/Home";

import TweetAnalysis from "./pages/TweetAnalysis/TweetAnalysis";

import TrendAnalysis from "./pages/TrendAnalysis/TrendAnalysis";

import CandidateComparison from "./pages/CandidateComparison/CandidateComparison";

import "./App.css";

function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* HOME */}

        <Route
          path="/"
          element={<Home />}
        />

        {/* TWEET ANALYSIS */}

        <Route
          path="/tweet-analysis"
          element={<TweetAnalysis />}
        />

        {/* TREND ANALYSIS */}

        <Route
          path="/trend-analysis"
          element={<TrendAnalysis />}
        />

        {/* CANDIDATE COMPARISON */}

        <Route
          path="/candidate-comparison"
          element={<CandidateComparison />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;