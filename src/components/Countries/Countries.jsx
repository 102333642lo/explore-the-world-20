import { useEffect, useState } from "react";
import { getCountries } from "../../utils/countriesApi";
import "./Countries.css";

function Countries() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("Todas");
  const [regionMenuOpen, setRegionMenuOpen] = useState(false);

  useEffect(() => {
    getCountries()
      .then((data) => {
        setCountries(data);
      })
      .catch(() => {
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredCountries = countries.filter((country) => {
    const matchesName = country.names?.common
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesRegion =
      selectedRegion === "Todas" || country.region === selectedRegion;

    return matchesName && matchesRegion;
  });

  if (loading) {
    return <p>Cargando países...</p>;
  }

  if (error) {
    return (
      <p>
        Lo sentimos, algo ha salido mal durante la solicitud.
        Es posible que haya un problema de conexión o que el
        servidor no funcione. Por favor, inténtalo más tarde.
      </p>
    );
  }

  return (
    <section className="countries">
      <div className="countries__toolbar">
        <h2 className="countries__title">Países del mundo</h2>

        <div className="countries__controls">
          <input
            className="countries__search"
            type="text"
            aria-label="Buscar país"
            placeholder="Buscar país..."
            value={searchTerm}
            onChange={(event) => {
              setSearchTerm(event.target.value);
              setVisibleCount(3);
            }}
          />

          <div className="countries__filter-container">
            <button
              type="button"
              className="countries__filter"
              onClick={() => setRegionMenuOpen(!regionMenuOpen)}
              aria-expanded={regionMenuOpen}
            >
              {selectedRegion === "Todas"
                ? "Todas las regiones"
                : selectedRegion === "Americas"
                  ? "América"
                  : selectedRegion === "Africa"
                    ? "África"
                    : selectedRegion === "Europe"
                      ? "Europa"
                      : selectedRegion === "Oceania"
                        ? "Oceanía"
                        : selectedRegion}
              <span>{regionMenuOpen ? "▲" : "▼"}</span>
            </button>

            {regionMenuOpen && (
              <div className="countries__filter-menu">
                {[
                  { value: "Todas", label: "Todas las regiones" },
                  { value: "Africa", label: "África" },
                  { value: "Americas", label: "América" },
                  { value: "Asia", label: "Asia" },
                  { value: "Europe", label: "Europa" },
                  { value: "Oceania", label: "Oceanía" },
                ].map((region) => (
                  <button
                    key={region.value}
                    type="button"
                    className="countries__filter-option"
                    onClick={() => {
                      setSelectedRegion(region.value);
                      setVisibleCount(3);
                      setRegionMenuOpen(false);
                    }}
                  >
                    {region.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="countries__list">
        {filteredCountries.length === 0 ? (
          <p>No se ha encontrado ningún país.</p>
        ) : (
          filteredCountries.slice(0, visibleCount).map((country) => (
            <article className="country" key={country.uuid}>
              {country.codes?.alpha_2 && (
                <img
                  className="country__flag"
                  src={`https://flags.restcountries.com/v5/w320/${country.codes.alpha_2.toLowerCase()}.png`}
                  alt={`Bandera de ${country.names?.common || "país"}`}
                />
              )}

              <h3>{country.names?.common || "Nombre no disponible"}</h3>
              <p>Capital: {country.capitals?.[0]?.name || "No disponible"}</p>
              <p>
                Población: {country.population?.toLocaleString("es-ES") ?? "No disponible"}
              </p>
              <p>
                Idiomas: {country.languages?.map((language) => language.name).join(", ") || "No disponible"}
              </p>
              <p>Región: {country.region}</p>
            </article>
          ))
        )}
      </div>

      {visibleCount < filteredCountries.length && (
        <button
          className="countries__button"
          onClick={() => setVisibleCount(visibleCount + 3)}
        >
          Mostrar más
        </button>
      )}
    </section>
  );
}

export default Countries;
