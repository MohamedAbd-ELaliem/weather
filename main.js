document.getElementById("btn").addEventListener("click", getWeather);

async function getWeather() {
  const loader = document.getElementById("loader");

  const cityElement = document.getElementById("city");
  const result = document.getElementById("result");
  const city = cityElement.value;

  if (!city) {
    result.textContent = "يعم داخل اسم أي حاجة تبعنا بقى";

    cityElement.addEventListener("input", () => {
      result.textContent = "";
    });

    return;
  }

  loader.style.display = "inline-block";

  try {
    const res = await fetch(`https://wttr.in/${city}?format=j1`);
    const data = await res.json();

    loader.style.display = "none";

    const current = data.current_condition[0];

    result.textContent = `
 المدينة: ${city}
الحرارة: ${current.temp_C}°C الرطوبة: ${current.humidity}%
 الحالة: ${current.weatherDesc[0].value}
سرعة الرياح: ${current.windspeedKmph} كم/س
     الوقت الان:${current.localObsDateTime}

`;
  } catch (error) {
    result.textContent = " api ضربت يا صحبي";
    loader.style.display = "none";
  }
}
