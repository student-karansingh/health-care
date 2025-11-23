

// var url = "https://api.covid19api.com/summary";
// axios.get(url).then(function (response) {
//   for (var n = 0; n < response.data.Countries.length; n++) {
//     $("#selectCountry").append(
//       "<option>" + response.data.Countries[n].Country + "</option>"
//     );
//   }
// });

// function showData() {
//   axios.get("https://api.covid19api.com/summary").then(function (response) {
//     for (var c = 0; c < response.data.Countries.length; c++) {
//       var selected = $("#selectCountry").find("option:selected").text();

//       if (response.data.Countries[c].Country == selected) {
//         console.log("yayy");
//         perc =
//           (response.data.Countries[c].TotalRecovered /
//             response.data.Countries[c].TotalConfirmed) *
//           100;
//         ctcases.html(response.data.Countries[c].TotalConfirmed);
//         ctrec.html(response.data.Countries[c].TotalRecovered);
//         ctdths.html(response.data.Countries[c].TotalDeaths);
//         ctperc.html(perc);
//         break;
//       }
//     }
//   });
// }
// showData();

// var darkswitch=document.getElementById("icon");

// if(localStorage.getItem("theme")==null)
// {
//   localStorage.setItem("theme","light");
// }

// let localData=localStorage.getItem("theme");
// if(localData=="light")
// {
  // darkswitch.src="../assets/darkmoon.png";
//   document.body.classList.remove("dark-theme");
// }
// else if(localData=="dark")
// {
  // darkswitch.src="../assets/sun.png";
//   darkswitch.classList.toggle("active");
//   document.body.classList.add("dark-theme");

// }

// darkswitch.onclick=function ()
// {
//   darkswitch.classList.toggle("active");
//   document.body.classList.toggle("dark-theme");
//   if(document.body.classList.contains("dark-theme"))
//   {
//     // darkswitch.src="../assets/sun.png";
//     localStorage.setItem("theme","dark");
//   }
//   else
//   {
//     // darkswitch.src="../assets/darkmoon.png";
//     localStorage.setItem("theme","light");
//   }
// }