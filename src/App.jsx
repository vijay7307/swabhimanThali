import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import swabhimanThali from './assets/swabhimanThali.jpg';
import ggv from './assets/download.png';
import nsslogo from './assets/nssLogo.png';

function App() {
  const [count, setCount] = useState(0);
  const [totalCount, setTotalCount] = useState(() => {
    return JSON.parse(localStorage.getItem("totalCount")) || 0;
  });
  const [previousSummary, setPreviousSummary] = useState(() => {
    return JSON.parse(localStorage.getItem("previousSummary")) || [];
  });

  const incrementCount = () => setCount(count + 1);
  const decrementCount = () => count > 0 && setCount(count - 1);
  
  const saveCount = () => {
    setTotalCount((prev) => {
      const newTotal = prev + count;
      localStorage.setItem("totalCount", JSON.stringify(newTotal));
      return newTotal;
    });
    setCount(0);
  };

  const endTodaysTask = () => {
    const date = new Date().toLocaleDateString();
    const newSummary = { date, totalCount, totalMoney: totalCount * 10 };
    const updatedSummary = [newSummary, ...previousSummary];
    localStorage.setItem("previousSummary", JSON.stringify(updatedSummary));
    localStorage.removeItem("totalCount");
    setPreviousSummary(updatedSummary);
    setTotalCount(0);
  };

  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.key === "ArrowRight") incrementCount();
      else if (event.key === "ArrowLeft") decrementCount();
      else if (event.key === "Enter") saveCount();
    };
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [count]);

  return (
    <Router>
      <div className="text-center p-5 bg-gray-100 min-h-screen">
        <header className="relative bg-white border-b-4 border-green-900 py-2 max-h-48 flex flex-col items-center">
          <img src={swabhimanThali} alt="NSS Banner" className="w-full max-h-48 object-cover rounded-md opacity-50" />
          <img src={ggv} alt="GGV Logo" className="absolute top-24 left-5 w-24 h-24 mix-blend-multiply" />
          <img src={nsslogo} alt="NSS Logo" className="absolute top-24 right-5 w-24 h-24 mix-blend-multiply" />
          <h1 className="absolute top-1/4 left-1/2 transform -translate-x-1/2 text-green-900 text-4xl font-bold">GGV SWABHIMAN THALI</h1>
        </header>

        <nav className="bg-green-700 rounded-lg shadow-md mt-5 p-2">
          <ul className="flex justify-center gap-5">
            <li><Link to="/" className="text-white text-lg px-4 py-2 hover:bg-green-800 rounded-md">Home</Link></li>
            <li><Link to="/stats" className="text-white text-lg px-4 py-2 hover:bg-green-800 rounded-md">Stats</Link></li>
            <li><Link to="/about" className="text-white text-lg px-4 py-2 hover:bg-green-800 rounded-md">About Us</Link></li>
            <li><Link to="/team" className="text-white text-lg px-4 py-2 hover:bg-green-800 rounded-md">Team</Link></li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={
            <div className="flex flex-col items-center gap-6 mt-6">
              <div className="border-2 border-gray-300 bg-white rounded-lg p-6 shadow-md w-64">
                <div className="text-3xl text-green-900 mb-4">{count}</div>
                <div className="flex justify-center gap-4">
                  <button onClick={incrementCount} className="bg-green-600 px-4 py-2 text-white rounded-md">+</button>
                  <button onClick={decrementCount} className="bg-red-600 px-4 py-2 text-white rounded-md">-</button>
                </div>
                <button onClick={saveCount} className="mt-4 bg-blue-600 px-6 py-2 text-white rounded-md">Save Count</button>
              </div>
              <div className="text-xl text-green-900">Total Money: ₹{count * 10}</div>
              <div className="text-xl text-green-900">Total Count: {totalCount} | Total Money: ₹{totalCount * 10}</div>
            </div>
          } />

          <Route path="/stats" element={
            <div className="mt-6 bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl text-green-900">Previous Money and Count</h2>
              <button onClick={endTodaysTask} className="mt-4 bg-yellow-600 px-6 py-2 text-white rounded-md">End Today's Task</button>
              <ul className="mt-4">
                {previousSummary.slice(0, 7).map((entry, index) => (
                  <li key={index} className="mt-2 text-lg">{entry.date} - Count: {entry.totalCount}, Money: ₹{entry.totalMoney}</li>
                ))}
              </ul>
            </div>
          } />

          <Route path="/about" element={
            <div className="mt-6 bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl text-green-900">About Us</h2>
              <p className="text-lg leading-7 mt-4">At SWABHIMAN THALI, we provide nutritious meals to students and staff at GGV for just ₹10. Our initiative, under NSS, fosters community and support.</p>
            </div>
          } />

          <Route path="/team" element={
            <div className="mt-6 bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl text-green-900">Our Team</h2>
              <div className="mt-4 text-lg">
                <p><strong>Siddharth Pal</strong> (B.Tech CSE 2024-28) - Developer & Technical Lead</p>
                <p><strong>Abhishek Nagar</strong> (B.Tech CSE 2024-28) - Idea & Project Manager</p>
              </div>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
