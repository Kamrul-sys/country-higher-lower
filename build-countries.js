const fs = require("fs/promises");

// =========================
// Config
// =========================

const OUTPUT_FILE = "./countries-dataset.json";

// =========================
// Fetch countries
// =========================

async function fetchCountries() {
  const url =
    "https://restcountries.com/v3.1/all?fields=name,cca2,population,area";

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch countries: ${response.status}`);
  }

  return response.json();
}

// =========================
// Validate + map data
// =========================

function isValidCountry(country) {
  return (
    country &&
    country.name &&
    country.name.common &&
    typeof country.name.common === "string" &&
    typeof country.cca2 === "string" &&
    typeof country.population === "number" &&
    typeof country.area === "number"
  );
}

function mapCountry(country) {
  return {
    name: country.name.common,
    code: country.cca2,
    population: country.population,
    area: country.area,
  };
}

// =========================
// Save dataset
// =========================

async function saveDataset(data) {
  await fs.writeFile(
    OUTPUT_FILE,
    JSON.stringify(data, null, 2),
    "utf8"
  );
}

// =========================
// Main builder
// =========================

async function buildDataset() {
  console.log("Fetching countries...");

  const rawData = await fetchCountries();

  const validCountries = rawData
    .filter(isValidCountry)
    .map(mapCountry);

  console.log(`Valid countries: ${validCountries.length}`);

  await saveDataset(validCountries);

  console.log(`Saved to ${OUTPUT_FILE}`);
}

buildDataset().catch((err) => {
  console.error("Error:", err);
});