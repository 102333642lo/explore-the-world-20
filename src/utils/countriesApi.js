const API_URL = "https://api.restcountries.com/countries/v5";
const API_KEY = import.meta.env.VITE_RESTCOUNTRIES_API_KEY;
const PAGE_SIZE = 100;

export async function getCountries() {
  try {
    const countries = [];
    let offset = 0;
    let hasMore = true;

    while (hasMore) {
      const response = await fetch(
        `${API_URL}?limit=${PAGE_SIZE}&offset=${offset}`,
        {
          headers: {
            Authorization: `Bearer ${API_KEY}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Error al obtener los países");
      }

      const data = await response.json();
      const pageCountries = data.data.objects;
      const meta = data.data.meta;

      countries.push(...pageCountries);

      hasMore = meta.more;
      offset += meta.count;
    }

    return countries;
  } catch (error) {
    console.error("Error al cargar los países:", error);
    throw error;
  }
}
