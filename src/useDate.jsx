import { useEffect, useState } from "react";

export default function useDate() {
  // stato che contiene la data e l'ora correnti
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    // imposta un intervallo che aggiorna la data ogni secondo
    const id = setInterval(() => {
      setDate(new Date());
    }, 1000);

    // funzione di cleanup: rimuove l'intervallo quando il componente si smonta
    return () => clearInterval(id);
  }, []);

  // ritorna l'oggetto Date aggiornato
  return date;
}
