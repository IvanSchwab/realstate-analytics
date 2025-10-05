'use client'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import { Transition } from "@headlessui/react";
import { useState } from 'react';

export default function App() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(0);

  return (
    <Router>
      <Navbar />
      <main className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>

        <button
          className="mb-4 px-4 py-2 bg-blue-500 text-white rounded"
          onClick={() => setOpen((open) => !open)}
        >
          Toggle
        </button>

        <Transition
          show={open}
          enter="transition-opacity duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity duration-300"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="p-4 bg-red-500 text-white rounded">
            I will fade in and out
          </div>
        </Transition>

        <button
          className="mt-4 px-4 py-2 bg-green-500 text-white rounded"
          onClick={() => setValue(v => v + 1)}
        >
          {value}
        </button>
      </main>
    </Router>
  );
}
