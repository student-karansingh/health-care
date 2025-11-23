"css" Folder Contains All The Stylesheets Used In The Website
// js for nav bar
// $(window).scroll(function () {
//   if ($(this).scrollTop() > 0 && $(window).width() > 992) {
//     $(".navbar").addClass("nav-sticky");
//   } else if ($(window).width() < 992) {
//     $(".navbar").addClass("nav-sticky");
//   } else $(".navbar").removeClass("nav-sticky");
// });

// js for bottom to top button
// $(document).ready(function () {
//   $(window).scroll(function () {
//     if ($(this).scrollTop() > 100) {
//       $("#scroll").fadeIn();
//     } else {
//       $("#scroll").fadeOut();
//     }
//   });
//   $("#scroll").click(function () {
//     $("html, body").animate({ scrollTop: 0 }, 600);
//     return false;
//   });
// });

// js for the table
// var wtcases = $("#w-cases");
// var wtrec = $("#w-recovered");
// var wtdths = $("#w-deaths");
// var wtperc = $("#w-perc");
// var ctcases = $("#c-cases");
// var ctrec = $("#c-recovered");
// var ctdths = $("#c-deaths");
// var ctperc = $("#c-perc");
// function worldGet() {
//   var url = '"https://api.covid19api.com/summary';
//   $.get(url, function (worldData) {
//     wtcases.innerHTML("5");
//   });
// }
// worldGet();
// axios.get("https://api.covid19api.com/summary").then(function (response) {
//   console.log(response.data.Countries[0].Country);
//   perc =
//     (response.data.Global.TotalRecovered /
//       response.data.Global.TotalConfirmed) *
//     100;
//   wtcases.html(response.data.Global.TotalConfirmed);
//   wtrec.html(response.data.Global.TotalRecovered);
//   wtdths.html(response.data.Global.TotalDeaths);
//   wtperc.html(perc);
// });
// js for nav bar
// $(window).scroll(function () {
//   if ($(this).scrollTop() > 0 && $(window).width() > 992) {
//     $(".navbar").addClass("nav-sticky");
//   } else if ($(window).width() < 992) {
//     $(".navbar").addClass("nav-sticky");
//   } else $(".navbar").removeClass("nav-sticky");
// });

// js for bottom to top button
// $(document).ready(function () {
//   $(window).scroll(function () {
//     if ($(this).scrollTop() > 100) {
//       $("#scroll").fadeIn();
//     } else {
//       $("#scroll").fadeOut();
//     }
//   });
//   $("#scroll").click(function () {
//     $("html, body").animate({ scrollTop: 0 }, 600);
//     return false;
//   });
// });

// js for the table
// var wtcases = $("#w-cases");
// var wtrec = $("#w-recovered");
// var wtdths = $("#w-deaths");
// var wtperc = $("#w-perc");
// var ctcases = $("#c-cases");
// var ctrec = $("#c-recovered");
// var ctdths = $("#c-deaths");
// var ctperc = $("#c-perc");
// function worldGet() {
//   var url = '"https://api.covid19api.com/summary';
//   $.get(url, function (worldData) {
//     wtcases.innerHTML("5");
//   });
// }
// worldGet();
// axios.get("https://api.covid19api.com/summary").then(function (response) {
//   console.log(response.data.Countries[0].Country);
//   perc =
//     (response.data.Global.TotalRecovered /
//       response.data.Global.TotalConfirmed) *
//     100;
//   wtcases.html(response.data.Global.TotalConfirmed);
//   wtrec.html(response.data.Global.TotalRecovered);
//   wtdths.html(response.data.Global.TotalDeaths);
//   wtperc.html(perc);
// });