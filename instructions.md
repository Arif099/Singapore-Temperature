**Objective:** Create a simple coding exercise that demonstrates how to use `fetch` and `async` to retrieve and display air temperature data from the https://api.data.gov.sg/v1/environment/air-temperature API.

## Steps
1. Create an async function named `fetchAirTemperature`.
2. Inside the function, use `fetch` to make an API call to `https://api.data.gov.sg/v1/environment/air-temperature`.
3. Use the `await` keyword and `.json()` method to extract the JSON data from the response.
4. Retrieve the `items` array from the JSON data.
5. Iterate over the `items` array using a `for..of` loop.
6. In each iteration, extract the `timestamp` and `readings` array from the `item`.
7. Iterate over the `readings` array using another `for..of` loop.
8. In the inner loop, extract the `station_id` and `value` properties from the reading.
9. Use a template literal to display the air temperature data in the console. Format: `Timestamp: [timestamp], Station ID: [station_id], Temperature: [value] °C`.
10. Call the `fetchAirTemperature` function to execute the code.

When you run the code, you will see air temperature data in the console:

Output example:
```
Timestamp: 2023-05-19T12:59:00+08:00, Station ID: S189, Temperature: 28.7 °C
Timestamp: 2023-05-19T12:59:00+08:00, Station ID: S117, Temperature: 28.9 °C
...
```
<details>
<summary>Full Code</summary>

```javascript
async function fetchAirTemperature() {
  const response = await fetch('https://api.data.gov.sg/v1/environment/air-temperature');
  const data = await response.json();
  const items = data.items;

  for (const item of items) {
    const timestamp = item.timestamp;
    const readings = item.readings;

    for (const reading of readings) {
      const stationId = reading.station_id;
      const temperature = reading.value;
      console.log(`Timestamp: ${timestamp}, Station ID: ${stationId}, Temperature: ${temperature} °C`);
    }
  }
}

fetchAirTemperature();
```
</details>
---