import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@mui/material";
import "./App.css";
import stage1Gif from './assets/stage1Gif.gif'
import stage2Gif1 from './assets/stage2Gif1.gif'
import stage2Gif2 from './assets/stage2Gif2.gif'
import stage2Gif3 from './assets/stage2Gif3.gif'
import stage2Gif4 from './assets/stage2Gif4.gif'
import stage2Gif5 from './assets/stage2Gif5.gif'
import stage2Gif6 from './assets/stage2Gif6.gif'
import stage3Gif1 from './assets/stage3Gif1.gif'
import secretStageGif from './assets/secretStageGif.gif'
import homeGif from './assets/homeGif.gif'
import finalGif from './assets/finalGif.gif'

interface StageProps {
  setStage: (stage: number) => void;
}

function BackgroundAnimation({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="background-container">
        {[...Array(100)].map((_, i) => (
          <motion.div
            key={i}
            className="falling-element"
            initial={{ y: -50, opacity: 0, x: Math.random() * window.innerWidth }}
            animate={{ y: "100vh", opacity: 1 }}
            transition={{
              duration: Math.random() * 5 + 3,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            {(() => {
              const rand = Math.random();
              return rand > 0.75 ? "😍" : rand > 0.5 ? "🌹" : rand > 0.25 ? "💖" : "🥺";
            })()}
          </motion.div>
        ))}
        <div className="content">{children}</div>
      </div>
    </>
  );
}

function Home({ setStage }: StageProps) {
  return (
    <>
      <img src={homeGif} alt="loading..." style={{ width: "200px", height: "200px" }} />
      <h1>Hey Timmy!</h1>
      <h3>I've got something for you...</h3>
      
      <Button onClick={() => setStage(1)} className="button" variant="contained" color="secondary">Begin</Button>
    </>
  );
}

function Chapter1({ setStage }: StageProps) {
  return (
    <> 
      <img src={stage1Gif} alt="loading..." style={{ width: "200px", height: "200px" }} />
      <h1>Chapter 1: The First Hello</h1>
      <h3>Once upon a time, we met, and everything changed...</h3>
      <p>We first met at Melbourne Central, a moment filled with quiet excitement and a few butterflies. The day flowed effortlessly, leading us to the beach, where the waves echoed our laughter. It was simple, easy, and perfect—just the beginning of something special. ❤️</p>
      <Button onClick={() => setStage(2)} className="button" variant="contained" color="secondary">Next</Button>
    </>
  );
}

function Chapter2({ setStage }: StageProps) {
  const [currentGif, setCurrentGif] = useState(0);
  const gifs = [stage2Gif5, stage2Gif1, stage2Gif2, stage2Gif3, stage2Gif4, stage2Gif6];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentGif((prevGif) => (prevGif + 1) % gifs.length);
    }, 2000);
    
    return () => clearInterval(interval);
  }, [gifs.length]);

  return (
    <>
      <div>
        <img 
          src={gifs[currentGif]} 
          alt="adventure" 
          className="fade" 
          style={{ width: "200px", height: "200px" }}
        />
      </div>
      <h1>Chapter 2: The Adventures</h1>
      <p>
        From spontaneous plans to endless laughter, every moment with you felt like magic. Whether it was little adventures or just being together, we made memories that felt like home. ❤️
        We've had our share of arguments, but each one only brought us closer, teaching us more about each other. From dancing around the house to laughing until we couldn't breathe, our love has been a beautiful mix of fun, challenges, and growth. Every moment with you is unforgettable.
      </p>
      <Button onClick={() => setStage(3)} className="button" variant="contained" color="secondary">Next</Button>
    </>
  );
}

function FinalPage({ setStage }: StageProps) {
  const [position, setPosition] = useState({ x: 260, y: 386 });
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const moveButton = () => {
    setPosition(() => {
      const newX = (Math.random() * window.innerWidth * 0.7) - (window.innerWidth * 0.3);
      const newY = (Math.random() * window.innerHeight * 0.7) - (window.innerHeight * 0.3);
      return {
        x: newX,
        y: newY,
      };
    });
  };

  return (
    <>
      <img src={stage3Gif1} alt="loading..." style={{ width: "200px", height: "200px" }} />
      <h1>The Big Question</h1>
      <h2>Will you be my Valentine? 💖</h2>
      <div className="button-container">
        <Button className="yes" variant="contained" color="primary" sx={{marginRight: '100px', height: '41px' }} onClick={() => setStage(4)}>
          Yes 🥰
        </Button>
        <motion.button
          ref={buttonRef}
          className="no"
          style={{ position: "absolute", left: `${position.x}px`, top: `${position.y}px`, borderRadius: '5px' }}
          onMouseEnter={moveButton}
          animate={{ left: position.x, top: position.y }}
          transition={{ type: "spring", stiffness: 100, damping: 10 }}
        >
          No 😭
        </motion.button>
      </div>
    </>
  );
}

function LastStage({ setStage }: StageProps) {
  return (
    <>
      <img src={finalGif} alt="loading..." style={{ width: "200px", height: "200px" }} onClick={() => setStage(5)}/>
      <h1>Yay! 🎉</h1>
      <p>You made me the happiest person today! I can't wait for more amazing moments together. ❤️</p>
    </>
  );
}

function SecretStage() {
  return (
    <>
      <img src={secretStageGif} alt="loading..." style={{ width: "200px", height: "200px" }} />
      <h1>Secret To A Happy Life</h1>
      <p>Let your bubu play games with his friends every day. ❤️</p>
    </>
  );
}

export default function App() {
  const [stage, setStage] = useState<number>(0);

  return (
    <BackgroundAnimation>
      {stage === 0 && <Home setStage={setStage} />}
      {stage === 1 && <Chapter1 setStage={setStage} />}
      {stage === 2 && <Chapter2 setStage={setStage} />}
      {stage === 3 && <FinalPage setStage={setStage} />}
      {stage === 4 && <LastStage setStage={setStage} />}
      {stage === 5 && <SecretStage/> }

    </BackgroundAnimation>
  );
}
