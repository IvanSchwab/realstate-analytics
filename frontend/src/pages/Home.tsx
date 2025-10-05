import { useEffect, useState } from "react";
import axios from "axios";

interface PropertyStats {
  avgPrice: number;
  totalProperties: number;
}

export default function Home() {
  const [stats, setStats] = useState<PropertyStats | null>(null);

  useEffect(() => {
    axios.get("http://localhost:4000/api/stats").then((res) => setStats(res.data));
  }, []);

  return (
    <section className="text-center">
      <h1 className="text-3xl font-bold mb-4">Estadísticas Inmobiliarias</h1>
      {stats ? (
        <div>
          <p>Promedio de precios: ${stats.avgPrice.toLocaleString()}</p>
          <p>Total de propiedades analizadas: {stats.totalProperties}</p>
        </div>
      ) : (
        <p>Cargando...</p>
      )}
    </section>
  );
}
