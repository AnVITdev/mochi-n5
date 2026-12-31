const cities = {
  hanoi: [21.028, 105.854],
  tokyo: [35.68, 139.69],
  hcm: [10.78, 106.7],
  danang: [16.06, 108.2],
  osaka: [34.69, 135.5],
  sapporo: [43.06, 141.35],
};
export default async function weather(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const city = req.query.city;
  if (req.method !== "GET") return res.status(405).end();
  if (typeof city !== "string" || !Object.hasOwn(cities, city))
    return res.status(400).end();
  const [lat, lon] = cities[city];
  try {
    const a = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=" +
        lat +
        "&longitude=" +
        lon +
        "&current=temperature_2m,apparent_temperature,weather_code",
      { signal: AbortSignal.timeout(5500) },
    );
    if (!a.ok) throw Error();
    const { temperature_2m, apparent_temperature, weather_code } = (
      await a.json()
    ).current;
    if (!Number.isFinite(temperature_2m) || !Number.isFinite(weather_code))
      throw Error();
    return res
      .status(200)
      .json({
        temp: Math.round(temperature_2m),
        feels: Number.isFinite(apparent_temperature)
          ? Math.round(apparent_temperature)
          : undefined,
        code: weather_code,
      });
  } catch {
    return res.status(503).end();
  }
}
