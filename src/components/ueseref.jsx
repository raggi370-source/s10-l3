import { useMemo, useState } from "react";

function Fibonacci() {
  const [indice, setIndice] = useState(1);

  const risultato = useMemo(() => {
    function fibonacci(n) {
      if (n <= 1) return n;
      return fibonacci(n - 1) + fibonacci(n - 2);
    }

    return fibonacci(indice);
  }, [indice]);

  return (
    <div>
      <p>Fibonacci({indice}) = {risultato}</p>

      <button onClick={() => setIndice(indice + 1)}>
        Aumenta indice
      </button>
    </div>
  );
}

export default Fibonacci;