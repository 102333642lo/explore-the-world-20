const API_URL = "https://api.restcountries.com/countries/v5";
const API_KEY = import.meta.env.VITE_RESTCOUNTRIES_API_KEY;

export function getCountries() {
  return fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${API_KEY}`,
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Error al obtener los países");
      }

      return response.json();
    })
    .then((data) => data.data.objects)
    .catch((error) => {
      console.error("Error al cargar los países:", error);
      throw error;
    });
}