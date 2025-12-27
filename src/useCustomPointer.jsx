import { useEffect, useState } from "react";

export default function useCustomPointer(content) {
  // stato che memorizza la posizione corrente del mouse
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // handler per l'evento di movimento del mouse
    const move = (e) => {
      setPos({
        x: e.clientX,
        y: e.clientY,
      });
    };

    // aggiunge l'event listener al movimento del mouse
    window.addEventListener("mousemove", move);

    // funzione di cleanup per rimuovere l'event listener
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // ritorna un elemento posizionato sulle coordinate del mouse
  return (
    <div
      style={{
        position: "fixed", // posizionamento relativo alla viewport
        left: pos.x, // coordinata orizzontale del mouse
        top: pos.y, // coordinata verticale del mouse
        transform: "translate(-50%, -50%)", // centratura rispetto al puntatore
        pointerEvents: "none", // evita interferenze con click e hover
        fontSize: "24px", // dimensione del cursore
      }}
    >
      {content}
    </div>
  );
}
