import { useState } from "react";
import AnimalSelector, { type AnimalType } from "../AnimalSelector";

export default function AnimalSelectorExample() {
  const [selected, setSelected] = useState<AnimalType | null>("dog");
  
  return (
    <AnimalSelector selected={selected} onSelect={setSelected} />
  );
}
