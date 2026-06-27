//variables
//sidebar action
var sidebar = document.getElementById("sidebar");
//aside sidebar
var aside = document.getElementById("aside");
//layout
var main = document.getElementById("main");

//bar icon
var btn = document.getElementById("btn");
//-----------------------------------------------------
//section-hero planets today

var todayImg = document.getElementById("img-space");
//button view
var buttonView = document.getElementById("view");
//date
var date = document.getElementById("date");
//-----------------------------------------------------





//Event button icon bar
btn.addEventListener("click", function () {
  sidebar.classList.remove("d-none");
  sidebar.classList.toggle("d-block");
});


//-------------------------------------------------------

       //body sidebar action
  var bodySidebar =document.getElementById("body-aside");

var One = document.getElementById("itemOne");
// Event item-two Lanches
var Two = document.getElementById("itemTwo");
// Event item-three Planets
var Three = document.getElementById("itemThree");

//--------------------------------------------

//Event sidebar  in some screens
sidebar.addEventListener("click", function () {
  sidebar.classList.toggle("d-none");
});
//-----------------------------------------------------//
One.addEventListener("click",function(){


 Today.classList.remove("d-none");
  itemOne.classList.add("bg-item");
  itemOne.classList.add("text-blue-400");

  Lanches.classList.add("d-none");
  itemTwo.classList.remove("bg-item");
  itemTwo.classList.remove("text-blue-400");

  planets.classList.add("d-none");
  itemThree.classList.remove("bg-item");
  itemThree.classList.remove("text-blue-400");

});


//Event Item-two
Two.addEventListener("click", function () {
  Today.classList.add("d-none");
  planets.classList.add("d-none");
  itemOne.classList.remove("bg-item");
  itemOne.classList.remove("text-blue-400");

  Lanches.classList.remove("d-none");
  itemTwo.classList.add("bg-item");
  itemTwo.classList.remove("color-item");
  itemTwo.classList.add("text-blue-400");

  itemThree.classList.remove("bg-item");
  itemThree.classList.add("color-item");
  itemThree.classList.remove("text-blue-400");
});
//===========================//
// Event Item-three
Three.addEventListener("click", function () {
  Today.classList.add("d-none");
  itemOne.classList.remove("bg-item");
  itemOne.classList.remove("text-blue-400");

  Lanches.classList.add("d-none");
  itemTwo.classList.remove("bg-item");
  itemTwo.classList.add("color-item");
  itemTwo.classList.remove("text-blue-400");

  planets.classList.remove("d-none");
  itemThree.classList.add("bg-item");
  itemThree.classList.remove("color-item");
  itemThree.classList.add("text-blue-400");
});


//-----------------------------------------------------------------------------
// section-one Today
var Today = document.getElementById("sectionToday");
// section-two lanches
var Lanches = document.getElementById("sectionLanches");
// section-three planets
var planets = document.getElementById("planetsSection");

// item one aside today
var itemOne = document.getElementById("item-one");
// Event item-two Lanches
var itemTwo = document.getElementById("item-two");
// Event item-three Planets
var itemThree = document.getElementById("item-three");
//Event item-one
itemOne.addEventListener("click", function () {
  Today.classList.remove("d-none");
  itemOne.classList.add("bg-item");
  itemOne.classList.add("text-blue-400");

  Lanches.classList.add("d-none");
  itemTwo.classList.remove("bg-item");
  itemTwo.classList.remove("text-blue-400");

  planets.classList.add("d-none");
  itemThree.classList.remove("bg-item");
  itemThree.classList.remove("text-blue-400");
});
//Event Item-two
itemTwo.addEventListener("click", function () {
  Today.classList.add("d-none");
  planets.classList.add("d-none");
  itemOne.classList.remove("bg-item");
  itemOne.classList.remove("text-blue-400");

  Lanches.classList.remove("d-none");
  itemTwo.classList.add("bg-item");
  itemTwo.classList.remove("color-item");
  itemTwo.classList.add("text-blue-400");

  itemThree.classList.remove("bg-item");
  itemThree.classList.add("color-item");
  itemThree.classList.remove("text-blue-400");
});
//===========================//
// Event Item-three
itemThree.addEventListener("click", function () {
  Today.classList.add("d-none");
  itemOne.classList.remove("bg-item");
  itemOne.classList.remove("text-blue-400");

  Lanches.classList.add("d-none");
  itemTwo.classList.remove("bg-item");
  itemTwo.classList.add("color-item");
  itemTwo.classList.remove("text-blue-400");

  planets.classList.remove("d-none");
  itemThree.classList.add("bg-item");
  itemThree.classList.remove("color-item");
  itemThree.classList.add("text-blue-400");
});

//------------------------------------------------------
//Request Apis
// Request API

var myHttp = new XMLHttpRequest();

myHttp.open(
  "GET",
  "https://api.nasa.gov/planetary/apod?api_key=nDRRcim14jVzUqC2wN2WRgGlGxfYKaNsX5OMOfI4",
);

myHttp.send();

myHttp.addEventListener("load", function () {
  if (myHttp.status == 200) {
    var response = myHttp.responseText;
    var finalResponse = JSON.parse(response);

    console.log(finalResponse);

    displayToday(finalResponse);
  }
});

function displayToday(data) {
  var box = "";

  box +=
  `
    <div class="col-lg-6 mt-4">
      <div class="top-text">
          <h4 class="text-white fw-medium">
              Today in Space
           </h4>
           <p class="slate-300 fs-6">
               Astronomy Picture of the Day -
            <span id="date" >
                        ${data.date}
            </span>
            </p>
            </div>
            <div>
                <img src="${data.url}" class="rounded-4 mt-3" alt="img-space-today" id="img-space"/>
            </div>
            <button id="view" class="d-none w p-2 rounded-3 fw-bold">
                <i class="fa-solid fa-expand"></i>
                View Full Resolution
            </button>
         </div>
         <div class=" col-lg-6 " id="today">
            <div class="top-items mt-5">
              <span class="bg-slate-800 p-2 mx-3 text-white  border-700 rounded-3" id="date">
                <i class="fa-solid fa-calendar-days text-white"></i>
              ${data.date}
              </span>
              <span class="fw-bold slate-300 bg-blue border-700 p-2 w-25 rounded-3">
               <i class="fa-solid fa-magnifying-glass fs-6"></i>
                Load
              </span>
              <span class="slate-300 bg-slate-800 mx-3 border-700 p-2 fw-bold  rounded-3 w-50">
                Today
              </span>
           </div>
              <div class="content slate-300  bg-slate-800 border-700 mt-5  p-3">
                <h4 class="text-white" id="title">
                ${data.title}
                </h4>
                <span id="date">
                  ${data.date}
                </span>
                <p id="explanation">
                ${data.explanation}
                </p>
              </div>
         <div class="info-today slate-300 rounded-3" >
            <h4>
            <i class="fa-solid fa-info bg-blue rounded-5"></i>
            Image Details
             </h4>
         <div class="d-flex justify-content-between  ">
          <div>
            <span>
                 Date
            </span>
        </div>
            <span>
           ${data.date}
            </span>
      </div>
       <div class="d-flex justify-content-between  ">
       <div>
        <span>
          Media Type
         </span>
      </div>
         <span>
           ${data.media_type}
         </span>
        </div>
            <div class="d-flex justify-content-between  ">
        <div>
            <span>
            Source
           </span>
          </div>
           <span>
           NASA APOD
        </span>
        </div>
          </div>
    `;
  //push in card
  document.getElementById("sectionToday").innerHTML = box;
  //-------------------------------------------------------------//
  //
  var todayImg = document.getElementById("img-space");
  var buttonView = document.getElementById("view");
  //-------------------------------------------------------------//
  //
  todayImg.addEventListener("mouseenter", function () {
    buttonView.classList.remove("d-none");
  });
  //-----------------------------------------------------//
  //
  todayImg.addEventListener("mouseleave", function () {
    buttonView.classList.add("d-none");
  });
}
//=========================================================================
 //
 var top = document.getElementById("top");

 //Apis item two  tpo                   // (Development)
 var https = new XMLHttpRequest();
 https.open("GET","https://lldev.thespacedevs.com/2.3.0/launches/upcoming");
 https.send();
 https.addEventListener("load",function(){
  if(https.status==200){
    var twoResponse=https.responseText;
    var twoFinal =JSON.parse(twoResponse);
    console.log(twoFinal.results)
    displayLanchesTwo(twoFinal.results)

  }
 });
 //
 function displayLanchesTwo(results){
  box3="";
 var launch = results[0];
  box3 +=
  `
   <div class="col-lg-7">
                <div class="top">
                  <span id="" class="featuer mx-4 text-blue-400 fw-medium bg-item rounded-5 p-1">
                    Featured Launch
                  </span>
                  <span id="" class="yellow fw-medium">

                  </span>
                </div>
                <div class="mt-3 p-4">
                  <h2 class="text-white fw-bold mb-4 " id="">
                    ${launch.name}
                  </h2>
                  <span class="mx-3 slate-300 fs-5">
                  ${launch.launch_service_provider.name}
                  </span>
                  <span class="slate-300 fs-5 ">
              ${launch.rocket.configuration.full_name}
                  </span>
                </div>
                <div class="row p-4 inf02">
                  <div class="col-lg-6 slate-300 p-3 rounded-3 ">
                    <div class="bg-space rounded-3 p-3">
                      <span>
                        Launch Date

                      </span>
                      <h5 id="date" class="mt-3">
                        Saturday, June 20, 2026
                      </h5>
                    </div>
  <div class="mt-3 rounded-3 bg-space p-3">
                      <span>

Location
                      </span>
                      <h5 id="loction" class="mt-3">
Cape Canaveral SFS, FL, USA
                      </h5>
                    </div>
                  </div>
                  <div class="col-lg-6 mt-3 slate-300">
     <div class="bg-space rounded-3 p-3">
                      <span>
                        Launch Date

                      </span>
                      <h5 id="date" class="mt-3">
                        Saturday, June 20, 2026
                      </h5>
                    </div>
  <div class="mt-3 rounded-3 bg-space p-3">
                      <span>

Location
                      </span>
                      <h5 id="loction" class="mt-3">
Cape Canaveral SFS, FL, USA
                      </h5>
                    </div>
                  </div>
                </div>
                <div class="p-4 slate-300 ">
                  <p id="info ">
    ${launch.status.description}
                </div>
              </div>
              <div class="col-lg-5">
                <img src="${launch.image.image_url}" class="plan">
              </div>

  `
 document.getElementById("top").innerHTML=box3;
 };

//--------------------------------------------------------------.......-//
// Rows Cards sectionLanches
var rows = document.getElementById("rows");

// Apis Items two                          //Production
var http = new XMLHttpRequest();
http.open("GET", "https://ll.thespacedevs.com/2.3.0/launches/upcoming");
http.send();
http.addEventListener("load", function () {
  if (http.status == 200) {
    var myResponse = http.responseText;
    var final = JSON.parse(myResponse);
  console.log(final.results)

    displayLanches(final.results);

  }
});

// function Lanches section
function displayLanches(results) {

  var box2 = "";
   for (var i = 0; i < results.length; i++) {
  box2 +=
  `
             <div class="col-lg-4 mb-5 ">
                <div class="rounded-4 border-700">

                  <div class="top">
                    <img src="${results[i].image?.image_url}" class="images">
                  </div>

                  <div class="body border-b rounded-2 bg-slate-900 slate-300 p-3">
                    <h4 class="mb-3">
                ${results[i].name}
                    </h4>
                    <h6>
                     ${results[i].launch_service_provider?.name}

                    </h6>
                    <h6>
                    ${results[i].last_updated}

                    </h6>
                    <h6>
                  ${results[i].net}

                    </h6>
                    <h6>
                ${results[i].rocket?.configuration?.name}

                    </h6>
                    <h6>
                   ${results[i].pad?.name}
                    </h6>

                  </div>

                  <div class="d-flex end gap-3  p-3   ">

                    <div>
                      <button class=" fw-bold p-2 rounded-4 bg-slate-800 ">
                        Details
                      </button>
                    </div>

                    <div>
                    <span class="slate-300">
                    </span>
                    </div>



    </div> <!-- rounded-4 -->

</div> <!-- col-lg-4 -->
              </div>
              `

}
 document.getElementById("rows").innerHTML= box2;
};
//==============================================================================================
       // item three planets
// row planets
var planet = document.querySelector("planets");
//-----------------------------------------------------------------------
    // Apis planets
var httpThree = new XMLHttpRequest();
httpThree.open("GET","https://solar-system-opendata-proxy.vercel.app/api/planets");
httpThree.send();
httpThree.addEventListener("load", function () {
  if (httpThree.status == 200) {
    var ResponseThree = httpThree.responseText;
    var finalThree = JSON.parse(ResponseThree);
  console.log(finalThree.bodies)

    displayPlanets(finalThree.bodies);
    displayInfo(finalThree.bodies[0])

  }
});

//Function Display Planets
function displayPlanets(bodies) {
  var box4="";
  for(var i= 0 ; i<bodies.length; i++){

  box4+=
  `
          <div class="one b col-lg-1 p-3 rounded-4    bg-slate-900 slate-300">
              <img src="${bodies[i].image}" class="rounded-5 planets">
              <h5>
              ${bodies[i].englishName}
              </h5>
              <span>
               ${bodies[i].gravity} AU
              </span>
            </div>
  `};

  document.getElementById("planets").innerHTML=box4;
};

//=================================================================
  // declier varbile id information
  var info = document.getElementById("information");
       //=========================================================//
//Function information
function displayInfo(bodies) {
  var box5="";

    box5+=`

  <div class="col-lg-7 bg-slate-900 mt-5 rounded-4">
            <div class="row p-3 ">
              <div class="col-lg-6">
                <img src="${bodies.image}" alt="" class="rounded-5 info-planet"/>
              </div>
              <div class="col-lg-6">
              <div class="d-flex  justify-content-between mt-4  ">
               <div>
                <h3 class="text-white fw-bold">
               ${bodies.englishName}
                </h3>
               </div>
               <div>
<i class="fa-solid fa-heart heart fs-5"></i>
               </div>


               </div>
  <p class="slate-400 fw-medium" >
 ${bodies.description}
               </p>
</div>

              </div>

              <div class="row data">
                <div class="col-lg-6">

                  <div>
                 <span>
                  Semimajor Axis
                 </span>
                 <h5>
       ${bodies.semimajorAxis}
                 </h5>
                  </div>

                  <div>
                    <span>
Mass
                    </span>
                    <h5>
 ${bodies.massValue} x 10^24 KG
                    </h5>

                  </div>
                  <div>
                    <span>
                      Orbital Period
                    </span>
                    <h5>
                         days
                    </h5>
                  </div>
                  <div>
                    <span>
                      Moons
                    </span>
                    <h5>
                      ${bodies.moon}
                    </h5>
                  </div>

                </div>



                <div class="col-lg-6">

                   <div>
                    <span>
                      Mean Radius
                    </span>
                    <h5>
          ${bodies.meanRadius}
                    </h5>

                  </div>
                   <div>
                    <span>
                    Densit
                    </span>
                    <h5>
                 ${bodies.density}g/cm³
                    </h5>

                  </div>
                   <div>
                    <span>
                     Rotation Period
                    </span>
                    <h5>

                      ${bodies.sideralRotation} hours
                    </h5>

                  </div>
                   <div>
                    <span>
                     Gravity
                    </span>
                    <h5>
      ${bodies.gravity}
                    </h5>

                  </div>

                                 </div>
              </div>

         </div>

  <div class="col-lg-4 mt-5 p-3 mb-3  rounded-4">
  <div class="disc">

    <div class="d-flex ">
          <i class="fa-solid fa-user-astronaut purple-500 "></i>
      <h6 class=" text-white fw-bold">

        Discovery Info
      </h6>
    </div>
    <div class="d-flex justify-content-between dis ">
      <div>
        <span>
          Discovered By
        </span>
      </div>
      <h6>
        Known since antiquity
      </h6>

    </div>

 <div class="d-flex justify-content-between dis ">
      <div>
        <span>
          Discovery Date
        </span>
      </div>
      <h6>

     Ancient times </h6>

    </div>
     <div class="d-flex justify-content-between dis ">
      <div>
        <span>
         Body Type
        </span>
      </div>
      <h6>
    Planet
      </h6>

    </div>
     <div class="d-flex justify-content-between dis ">
      <div>
        <span>

       Volume </span>
      </div>
      <h6>
        1.08321 × 10^12 km³
      </h6>

    </div>

</div>




<div class="idea mt-3 " id="idea">
     <div class="d-flex gap-2">
      <i class="fa-solid fa-lightbulb yellow"></i>
      <h6>
        Quick Facts
      </h6>
     </div>
     <div>
      <i class="fa-solid fa-check green"></i>
      <span>
Mass: 5.97237 × 10^24 kg
      </span>
      <br/>
      <i class="fa-solid fa-check green"></i>
      <span>
Surface gravity: 9.80665 m/s²
      </span>
      <br/>
      <i class="fa-solid fa-check green"></i>
      <span>
Density: 5.5136 g/cm³
      </span>
      <br/>
       <i class="fa-solid fa-check green"></i>
      <span>

Axial tilt: 23.4393°
      </span>
     </div>
  </div>






 <div class="disc mt-3">

    <div class="d-flex ">
          <i class="fa-solid fa-user-astronaut purple-500 "></i>
      <h6 class=" text-white fw-bold">

      Orbital Characteristics
      </h6>
    </div>
    <div class="d-flex justify-content-between dis ">
      <div>
        <span>
         Perihelion
        </span>
      </div>
      <h6>
      147.1M km
      </h6>

    </div>

 <div class="d-flex justify-content-between dis ">
      <div>
        <span>
        Aphelion
        </span>
      </div>
      <h6>

152.1M km

    </div>
     <div class="d-flex justify-content-between dis ">
      <div>
        <span>
      Eccentricity        </span>
      </div>
      <h6>
  0.01670
      </h6>

    </div>
     <div class="d-flex justify-content-between dis ">
      <div>
        <span>
Inclination
        </span>
      </div>
      <h6>
     N/A
      </h6>

</div>
   <div class="d-flex justify-content-between dis ">
      <div>
        <span>
Inclination
        </span>
      </div>
      <h6>
     N/A
      </h6>

    </div>

   <div class="d-flex justify-content-between dis ">
      <div>
        <span>
Inclination
        </span>
      </div>
      <h6>
     N/A
      </h6>

    </div>
</div>

<button class="more">
 Learn More
 </button>
   </div>



    `

  document.getElementById("information").innerHTML=box5;

}
