import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
// task-BONUS
import Workercard from "./component/Workercard";

// task-2
const Myname = "Sofii";
// task-3
const Message = "Ласкаво просимо до нашого сайту!";
// task-4
const Imagesrc =
  "https://i.pinimg.com/736x/eb/67/de/eb67de09694778c3134a29d3498d3139.jpg";
const Imagealt = "squeezed cat";
// task-5-6
const Site = {
  site_name: "spotify",
  url: "https://open.spotify.com",
};
// task-7
const Num1 = 1908;
const Num2 = 1493;
const Result = Num1 + Num2;
// task-8
const colors = ["black", "gray", "dark-blue"];

function App() {
  return (
    <>
      <h1>Heyy {Myname}</h1>
      <p>{Message}</p>
      <img src={Imagesrc} alt={Imagealt} />
      <div>
        <a href={Site.url}>{Site.site_name}</a>
      </div>
      <p>1908 + 1493 = {Result}</p>
      <div>
        <ul>
          {colors.map((color, index) => (
            <li key={index}>{color}</li>
          ))}
        </ul>
      </div>
      <h2>BONUS</h2>
      <Workercard />
    </>
  );
}

export default App;
