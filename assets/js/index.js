// WRITE YOUR JS CODE HERE
const API_KEY = "eFI3jRFfyoynRi3R2kpa36UWpASv5FxQ2xZ8UwkZ";
let linkAside = document.querySelectorAll(".nav-link");
// select section main
let todayInSpace = document.querySelector("#today-in-space");
let launches = document.querySelector("#launches");
let planets = document.querySelector("#planets");
// select featured launch IN SECTION LANCHE
let featuredLaunch = document.querySelector("#featured-launch");

// for loop because to check click which link
for (let j = 0; j < linkAside.length; j++) {
  linkAside[j].addEventListener("click", (e) => {
    let date = e.currentTarget.getAttribute("data-section");
    if (date == "launches") {
      launches.classList.remove("hidden");
      todayInSpace.classList.add("hidden");
      planets.classList.add("hidden");
      updateHover(j);
    } else if (date == "today-in-space") {
      todayInSpace.classList.remove("hidden");
      launches.classList.add("hidden");
      planets.classList.add("hidden");
      updateHover(j);
    } else if (date == "planets") {
      planets.classList.remove("hidden");
      launches.classList.add("hidden");
      todayInSpace.classList.add("hidden");
      updateHover(j);
    }
  });
}
// function to update hover link aside
function updateHover(index) {
  for (let i = 0; i < linkAside.length; i++) {
    linkAside[i].classList.remove("bg-blue-500/10", "text-blue-400");
    if (!linkAside[i].classList.contains("text-slate-300")) {
      linkAside[i].classList.add("hover:bg-slate-800", "text-slate-300");
    }
  }

  linkAside[index].classList.add("bg-blue-500/10", "text-blue-400");
  linkAside[index].classList.remove("hover:bg-slate-800", "text-slate-300");
}

// <***-- today-in-space SECTION JS CODE ***-->
let links = document.querySelectorAll("a");
let dateInput = document.getElementById("apod-date-input");
let span = dateInput.nextElementSibling;
let apodImage = document.getElementById("apod-image");
let todayBtn = document.getElementById("today-apod-btn");
let loadDataBtn = document.getElementById("load-date-btn");
let apodLoading = document.getElementById("apod-loading");
let apodLoadingError = document.getElementById("apod-loading-error");
let viewFull = document.getElementById("view");

let apodTitle = document.getElementById("apod-title");
let apodDateDetail = document.getElementById("apod-date-detail");
let apodExplanation = document.getElementById("apod-explanation");
let apodDateInfo = document.getElementById("apod-date-info");
let apodMediaType = document.getElementById("apod-media-type");
let apodCopyright = document.getElementById("apod-copyright");
let apodDate = document.getElementById("apod-date");

const today = new Date().toISOString().slice(0, 10);
dateInput.setAttribute("max", today);

dateInput.addEventListener("change", () => {
  span.innerHTML = new Date(dateInput.value).toDateString().slice(4, 15);
});

loadDataBtn.addEventListener("click", async () => {
  apodLoading.classList.remove("hidden");
  apodImage.classList.add("hidden");
  apodLoadingError.classList.add("hidden");

  let data = await fetch(
    `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${dateInput.value}`
  );

  let res = await data.json();

  apodMediaType.innerHTML = res.media_type ?? "Unknown";
  apodLoading.classList.add("hidden");

  if (res.code != 404) {
    apodTitle.innerHTML = res.title;
    apodDateDetail.innerHTML = span.innerHTML;
    apodExplanation.innerHTML = res.explanation;
    apodDateInfo.innerHTML = span.innerHTML;
    apodCopyright.innerHTML = "&copy; Copyright: " + res.copyright;
    apodDate.innerHTML = `Astronomy Picture of the Day - ${span.innerHTML}`;

    apodTitle.classList.remove("hidden");
    apodExplanation.classList.remove("hidden");
    apodCopyright.classList.remove("hidden");
  } else {
    apodDateDetail.innerHTML = `<i class="fas fa-calendar mr-1"></i> Invalid Date`;
    apodDateInfo.innerHTML = "Invalid Date";
    apodDate.innerHTML = `Astronomy Picture of the Day - Invalid Date`;

    apodTitle.classList.add("hidden");
    apodExplanation.classList.add("hidden");
    apodCopyright.classList.add("hidden");
  }

  if (res.hdurl) {
    apodImage.setAttribute("src", res.hdurl);
    apodImage.classList.remove("hidden");
    apodLoadingError.classList.add("hidden");

    viewFull.classList.remove("hidden");
  } else {
    apodLoadingError.classList.remove("hidden");
    apodImage.classList.add("hidden");

    viewFull.classList.add("hidden");
  }
});

todayBtn.addEventListener("click", () => {
  dateInput.value = today;
  loadDataBtn.click();
});

todayBtn.click();
span.innerHTML = new Date(dateInput.value).toDateString().slice(4, 15);

viewFull.addEventListener("click", () => {
  window.open(apodImage.src, "_blank");
});

// <***-- Launches SECTION JS CODE ***-->

async function fetchLaunches() {
  let res = await fetch(
    "https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10"
  );
  let data = await res.json();
  let finalData = data.results;
  displayFeaturedLaunch(finalData);
  launchCard(finalData);
}

fetchLaunches();

function displayFeaturedLaunch(finalData) {
  let statusSpan = featuredLaunch.querySelector("#status");
  let mainName = featuredLaunch.querySelector("#main-name");
  let fProvider = featuredLaunch.querySelector("#f-provider");
  let fRocket = featuredLaunch.querySelector("#f-rocket");
  let fDescription = featuredLaunch.querySelector("#f-description");
  let fLocation = featuredLaunch.querySelector("#f-location");
  let fCountry = featuredLaunch.querySelector("#f-Country");
  let fImage = featuredLaunch.querySelector("#f-image");
  fProvider.innerHTML = finalData[0].launch_service_provider.name;
  fLocation.innerHTML = finalData[0].pad.location.name;
  fCountry.innerHTML = finalData[0].pad.country.name;
  fRocket.innerHTML = finalData[0].rocket.configuration.name;
  statusSpan.innerHTML = finalData[0].status.name;
  mainName.innerHTML = finalData[0].name;
  fDescription.innerHTML = finalData[0].mission
    ? finalData[0].mission.description
    : "No description available for this mission.";
  let imageUrl = finalData[0].image?.url;

  if (imageUrl) {
    fImage.src = imageUrl;
    fImage.classList.remove("hidden");
  } else {
    fImage.classList.add("hidden");
  }
}

function launchCard(finalData) {
  let cartona = "";
  let launchGrid = document.querySelector("#launches-grid");

  for (let i = 1; i < finalData.length; i++) {
    let data = finalData[i];
    let imageContent;
    if (data.image && data.image.image_url) {
      imageContent = `<img src="${data.image.image_url}" alt="${data.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">`;
    } else {
      imageContent = `
        <div class="w-full h-full flex items-center justify-center bg-slate-800">
          <i class="fas fa-rocket text-5xl text-slate-700"></i>
        </div>
      `;
    }

    cartona += `
    <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer flex flex-col h-full">
      
      <div class="relative h-48 bg-slate-900/50 flex items-center justify-center overflow-hidden">
        ${imageContent} 
        
        <div class="absolute top-3 right-3">
          <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
            ${data.status ? data.status.abbrev : "TBD"}
          </span>
        </div>
      </div>

      <div class="p-5 flex flex-col flex-1 justify-between">
        <div>
          <div class="mb-3">
            <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
              ${data.name}
            </h4>
            <p class="text-sm text-slate-400 flex items-center gap-2">
              <i class="fas fa-building text-xs"></i>
              ${
                data.launch_service_provider
                  ? data.launch_service_provider.name
                  : "Unknown Provider"
              }
            </p>
          </div>

          <div class="space-y-2 mb-4">
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-calendar text-slate-500 w-4"></i>
              <span class="text-slate-300">
                ${new Date(data.net).toLocaleDateString()}
              </span>
            </div>
            
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-clock text-slate-500 w-4"></i>
              <span class="text-slate-300">
                 ${new Date(data.net).toLocaleTimeString([], {
                   hour: "2-digit",
                   minute: "2-digit",
                 })}
              </span>
            </div>

            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-rocket text-slate-500 w-4"></i>
              <span class="text-slate-300">
                ${
                  data.rocket && data.rocket.configuration
                    ? data.rocket.configuration.name
                    : "Unknown Rocket"
                }
              </span>
            </div>

            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
              <span class="text-slate-300 line-clamp-1">
                ${
                  data.pad && data.pad.location
                    ? data.pad.location.name
                    : "Unknown Location"
                }
              </span>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-2 pt-4 border-t border-slate-700 mt-auto">
          <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
            Details
          </button>
          <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
            <i class="far fa-heart"></i>
          </button>
        </div>

      </div>
    </div>
    `;
  }

  launchGrid.innerHTML = cartona;
}
// <***-- PLANETS SECTION JS CODE ***-->
let allPlanetsData = [];

async function fetchPlanets() {
  let res = await fetch(
    "https://solar-system-opendata-proxy.vercel.app/api/planets"
  );
  let data = await res.json();
  allPlanetsData = data.bodies;
  console.log("Data Loaded:", allPlanetsData);
}

fetchPlanets();
let planetsCard = document.querySelectorAll(".planet-card");

for (let i = 0; i < planetsCard.length; i++) {
  planetsCard[i].addEventListener("click", (e) => {
    let planetName = e.currentTarget.getAttribute("data-planet-id");

    displayPlanetDetails(planetName);
  });
}

function displayPlanetDetails(planetName) {
  let filteredPlanets = allPlanetsData.filter(
    (planet) => planet.englishName.toLowerCase() === planetName.toLowerCase()
  );

  let planetApiData = filteredPlanets[0];

  if (!planetApiData) {
    console.log("error no data found");
    return;
  }

  document.getElementById("planet-detail-name").innerHTML =
    planetApiData.englishName;
  document.getElementById("planet-detail-description").innerHTML =
    planetApiData.description;

  document.getElementById("planet-detail-image").src = planetApiData.image;

  document.getElementById("planet-distance").innerHTML =
    planetApiData.semimajorAxis + " km";
  document.getElementById("planet-radius").innerHTML =
    planetApiData.meanRadius + " km";

  if (planetApiData.mass) {
    document.getElementById("planet-mass").innerHTML =
      planetApiData.mass.massValue +
      " × 10^" +
      planetApiData.mass.massExponent +
      " kg";
  }

  document.getElementById("planet-density").innerHTML =
    planetApiData.density + " g/cm³";
  document.getElementById("planet-gravity").innerHTML =
    planetApiData.gravity + " m/s²";
  document.getElementById("planet-orbital-period").innerHTML =
    planetApiData.sideralOrbit + " days";
  document.getElementById("planet-rotation").innerHTML =
    Math.floor(planetApiData.sideralRotation) + " hours";

  let moons = planetApiData.moons ? planetApiData.moons.length : 0;
  document.getElementById("planet-moons").innerHTML = moons;
  document.getElementById("planet-temp").innerHTML =
    planetApiData.avgTemp + " K";
}
