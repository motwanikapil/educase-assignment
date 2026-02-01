import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import PopXWelcome from "./components/popx-welcome";
import PopXLogin from "./components/popx-login";
import PopXCreateAccount from "./components/popx-create-account";
import PopXAccountSettings from "./components/popx-account-settings";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(0);

  const mapper = {
    0: <PopXWelcome />,
    1: <PopXLogin />,
    2: <PopXCreateAccount />,
    3: <PopXAccountSettings />,
  };

  const mapperLength = Object.keys(mapper).length;

  const nextStep = () => setStep((prev) => (prev + 1) % mapperLength);
  const prevStep = () =>
    setStep((prev) => (prev - 1 + mapperLength) % mapperLength);

  return (
    <main className="flex flex-col relative min-h-screen">
      <section>{mapper[step]}</section>
      <div className="absolute inset-y-0 left-0 flex items-center pl-4 z-10">
        <button
          onClick={prevStep}
          className="h-12 w-12 flex items-center justify-center bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
        >
          ←
        </button>
      </div>
      <div className="absolute inset-y-0 right-0 flex items-center pr-4 z-10">
        <button
          onClick={nextStep}
          className="h-12 w-12 flex items-center justify-center bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
        >
          →
        </button>
      </div>
    </main>
  );
}

export default App;
