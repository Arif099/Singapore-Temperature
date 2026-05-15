// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

async function fetchAirTemperature() {
  try {
    const response = await fetch(
      `https://api.data.gov.sg/v1/environment/air-temperature`
    );
    const data = await response.json();
    const items = data.items;
    for (const item of items) {
      const timestamp = item.timestamp;
      const readings = item.readings;

      for (const reading of readings) {
        const stationId = reading.station_id;
        const value = reading.value;
        console.log(
          `Timestamp: ${timestamp}, Station ID: ${stationId}, Temperature: ${value} °C`
        );
      }
    }
  } catch (error) {
    console.log('Error in fetch, ', error);
  }
}

fetchAirTemperature();
