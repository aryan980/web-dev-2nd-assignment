const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");
const historyList = document.getElementById("history");
const logBox = document.getElementById("logBox");

function log(msg){
console.log(msg);
logBox.textContent += msg + "\n";
}

searchBtn.addEventListener("click", () => {
const city = cityInput.value.trim();
if(city===""){
alert("Enter city name");
return;
}
getWeather(city);
});

async function getWeather(city){

log("1️ Function start");

try{

log("2️ Before fetch call");

const response = await fetch(`https://wttr.in/${city}?format=j1`);

log("3️ After fetch response");

const data = await response.json();

log("4️ JSON parsed");

const temp = data.current_condition[0].temp_C;
const condition = data.current_condition[0].weatherDesc[0].value;

weatherResult.innerHTML = `
<p><b>City:</b> ${city}</p>
<p><b>Temperature:</b> ${temp} °C</p>
<p><b>Condition:</b> ${condition}</p>
`;

saveHistory(city);

}catch(err){

log(" Error caught");
weatherResult.innerHTML = "Error fetching weather data";

}

log("5️ Function end");
}

function saveHistory(city){

let history = JSON.parse(localStorage.getItem("cities")) || [];

if(!history.includes(city)){
history.push(city);
localStorage.setItem("cities",JSON.stringify(history));
}

displayHistory();
}

function displayHistory(){

historyList.innerHTML="";

let history = JSON.parse(localStorage.getItem("cities")) || [];

history.forEach(city=>{

let li=document.createElement("li");
li.textContent=city;

li.addEventListener("click",()=>{
getWeather(city);
});

historyList.appendChild(li);

});

}

displayHistory();
