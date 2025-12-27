import { useEffect, useState } from "react";

export default function useKeyPress(targetKey) {
  // stato che indica se il tasto specificato è attualmente premuto
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    // handler per l'evento keydown
    const handleKeyDown = (e) => {
      if (e.key === targetKey) {
        setIsPressed(true);
      }
    };

    // handler per l'evento keyup
    const handleKeyUp = (e) => {
      if (e.key === targetKey) {
        setIsPressed(false);
      }
    };

    // aggiuta degli event listener alla finestra
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    // funzione di cleanup: rimozione degli event listener
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [targetKey]);

  // ritorna true se il tasto è premuto, false altrimenti
  return isPressed;
}
