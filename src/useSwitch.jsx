import { useState } from "react";

export default function useSwitch() {
  // stato booleano inizializzato a false
  const [value, setValue] = useState(false);

  // funzione che inverte il valore precedente (true - false)
  const toggle = () => {
    setValue((prev) => !prev);
  };

  // ritorna il valore corrente e la funzione di toggle
  return [value, toggle];
}
