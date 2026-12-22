import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
  return <h1>TriceraCash Dashboard</h1>;
}

function About() {
  return <h1>About</h1>;
}

const App = () => {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;