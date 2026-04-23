import { bootstrapApp } from "./app/bootstrap";
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    bootstrapApp();
  }, []);

  return (
    <main className="page">
      <h1>Travel Map Tracker</h1>
      <p>Vite + React + TypeScript starter is ready.</p>
      <p>Next step: implement map modules and trip flows from `TODO.md`.</p>
    </main>
  );
}
