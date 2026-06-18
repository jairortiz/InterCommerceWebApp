import { memo, useEffect, useState } from "react";

interface SearchBarProps {
  value: string;
  onSearch: (value: string) => void;
}

function SearchBarComponent({ value, onSearch }: SearchBarProps) {
  // Estado local para el input, con debounce hacia el filtro de la URL
  const [text, setText] = useState(value);
  const [prevValue, setPrevValue] = useState(value);

  // Sincroniza con el valor externo (URL) sin usar useEffect:  
  if (value !== prevValue) {
    setPrevValue(value);
    setText(value);
  }
  
  // Debounce: no escribimos en la URL en cada tecla
  useEffect(() => {
    const id = setTimeout(() => {
      if (text !== value) onSearch(text);
    }, 400);
    return () => clearTimeout(id);
  }, [text, value, onSearch]);

  return (
    <input
      type="search"
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder="Buscar productos..."
      className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
    />
  );
}

export const SearchBar = memo(SearchBarComponent);
