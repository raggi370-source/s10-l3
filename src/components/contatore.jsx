import { useEffect, useState } from "react";

function Counter() {
    const [numero, setNumero] = useState(0);

    useEffect(() => {
        document.title = `Contatore: ${numero}`;
    }, [numero]);

    return (
        <div>
            <button onClick={() => setNumero(numero + 1)}>
                Valore: {numero}
            </button>
            <button onClick={() => setNumero(numero - numero)}>
                Prova
            </button>
        </div>
    );
}

export default Counter