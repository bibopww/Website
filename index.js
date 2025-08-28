$(document).ready(function () {
  // Book a Visit
  $(".close").click(function () {
    $(".modalbox").css("opacity", "0");
    $(".modalbox").css("pointer-events", "none");
    $(".sidebar").css("opacity", "0");
    $(".sidebar").css("pointer-events", "none");
  });
  $(".btn").click(function () {
    $(".modalbox").css("opacity", function (index, currentOpacity) {
      return currentOpacity === "0" ? "1" : "0";
    });
    $(".modalbox").css("pointer-events", function (index, currentEvents) {
      return currentEvents === "none" ? "auto" : "none";
    });
  });
  $(".bmenu").click(function () {
    $(".sidebar").css("right", "0%");
  });
  $(".navbarlink").click(function () {
    $(".sidebar").css("right", "-100%");
  });
  $(".menuselector:nth-child(1)").click(function () {
    $(".menuselector").css("color", "#f2873f");
    $(".menuselector:nth-child(1)").css("color", "#c25e1b");
    $(".menusection").css("display", "flex");
    $(".menusection2").css("display", "flex");
    $(".menusection3").css("display", "none");
    $(".menusection:nth-child(2)").css("display", "none");
    $(".menusection:nth-child(3)").css("display", "none");
  });
  $(".menuselector:nth-child(2)").click(function () {
    $(".menuselector").css("color", "#f2873f");
    $(".menuselector:nth-child(2)").css("color", "#c25e1b");
    $(".menusection").css("display", "none");
    $(".menusection2").css("display", "none");
    $(".menusection3").css("display", "none");
    $(".menusection:nth-child(2)").css("display", "flex");
    $(".menusection:nth-child(3)").css("display", "none");
  });
  $(".menuselector:nth-child(3)").click(function () {
    $(".menuselector").css("color", "#f2873f");
    $(".menuselector:nth-child(3)").css("color", "#c25e1b");
    $(".menusection").css("display", "none");
    $(".menusection2").css("display", "none");
    $(".menusection3").css("display", "none");
    $(".menusection:nth-child(2)").css("display", "none");
    $(".menusection:nth-child(3)").css("display", "flex");
  });
  $(".menuselector:nth-child(4)").click(function () {
    $(".menuselector").css("color", "#f2873f");
    $(".menuselector:nth-child(4)").css("color", "#c25e1b");
    $(".menusection").css("display", "none");
    $(".menusection2").css("display", "none");
    $(".menusection3").css("display", "flex");
    $(".menusection:nth-child(2)").css("display", "none");
    $(".menusection:nth-child(3)").css("display", "none");
  });
});
