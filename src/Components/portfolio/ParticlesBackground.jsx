import { useEffect, useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBackground() {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const particlesLoaded = useCallback(async (container) => {
  }, []);
  
  const particlesOptions = {
    fullScreen: { 
        enable: true,
        zIndex: -1, 
    },
    background: {
        color: {
            value: "#0d47a1", 
        },
    },
    particles: {
        number: {
            value: 80, 
            density: {
                enable: true,
                value_area: 800,
            },
        },
        color: {
            value: "#ffffff", 
        },
        shape: {
            type: "circle", 
        },
        links: {
            enable: true, 
            distance: 150, 
            color: "#ffffff",
            opacity: 0.4,
            width: 1,
        },
        move: {
            enable: true,
            speed: 3, 
            direction: "none",
            random: false,
            straight: false,
            out_mode: "out",
            bounce: false,
            attract: {
                enable: false,
                rotateX: 600,
                rotateY: 1200,
            },
        },
    },
    interactivity: {
        events: {
            onhover: {
                enable: true,
                mode: "repulse", 
            },
            onclick: {
                enable: true,
                mode: "push", 
            },
        },
        modes: {
            repulse: {
                distance: 100,
                duration: 0.4,
            },
            push: {
                quantity: 4,
            },
        }
    },
  };

  return (
   
    <Particles
      id="tsparticles" 
      init={particlesInit}
      loaded={particlesLoaded}
      options={particlesOptions} 
      className="particles-canvas"
    />
  );
}