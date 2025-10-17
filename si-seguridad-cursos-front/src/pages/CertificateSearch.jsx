import { useEffect, useState } from "react";
import { fetchCertificates } from "../services/certificateService";

export default function CertificateSearch() {
  const [dni, setDni] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [found, setFound] = useState(null);

  useEffect(() => {
    fetchCertificates()
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  function serialDateToReadable(serialDate) {
    if (!serialDate) return "N/A";
    const MS_PER_DAY = 24 * 60 * 60 * 1000;
    const dateOffset = new Date(Date.UTC(1899, 11, 30));
    const finalDate = new Date(dateOffset.getTime() + serialDate * MS_PER_DAY);
    return finalDate.toLocaleDateString("es-AR");
  }

  const handleSearch = (value) => {
    setDni(value);
    const query = value.trim().replaceAll(".", "").replaceAll("-", "");
    if (query.length < 5) return setFound(null);
    const match = data.find((c) =>
      c.DNI?.toString().trim().replaceAll(".", "").replaceAll("-", "") === query
    );
    setFound(match || false);
  };

  return (
    <div className="container">
      <h1>Buscador de Certificados</h1>
      <p>Ingresa tu DNI para verificar el estado de tu certificado.</p>

      <div className="search-box">
        <input
          type="text"
          value={dni}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Ingresa tu DNI"
        />
        <p className="message loading">
          {loading ? "Cargando datos del curso..." : "Datos listos para buscar"}
        </p>
      </div>

      {!loading && found === false && (
        <p className="message no-results">No se encontró un certificado activo para ese DNI.</p>
      )}

      {found && (
        <div className="certificate-card">
          <h2>Detalles del Certificado</h2>
          <p><strong>Curso:</strong> {found.Curso || "HTML"}</p>
          <p><strong>Nombre Completo:</strong> {found["Nombre y Apellido"]}</p>
          <p><strong>DNI:</strong> {found.DNI}</p>
          <p><strong>Estado:</strong> <span style={{ color: found.Color }}>{found.Estado}</span></p>
          <p><strong>Vencimiento:</strong> {serialDateToReadable(found["FECHA_VENCIM."])}</p>
        </div>
      )}
    </div>
  );
}
