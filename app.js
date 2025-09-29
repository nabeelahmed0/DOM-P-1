let istatus = document.querySelector("h5");
let add = document.querySelector("#add");
let flag = true;
let newImg = document.getElementById("img");
let newFlag = true;

// let removeFr = document.querySelector("#remove")

// add.addEventListener("click", function () {
//   istatus.innerHTML = "Friends";
//   istatus.style.color = "green"

// });

// removeFr.addEventListener("click",function(){
//   istatus.innerHTML = "Stranger"
//   istatus.style.color = "red"
// }
// )

add.addEventListener("click", function () {
  if (flag === true) {
    istatus.innerHTML = "friend";
    istatus.style.color = "green";
    flag = false;
  } else {
    istatus.innerHTML = "stranger";
    istatus.style.color = "red";
    flag = true;
  }

  if (newFlag === true) {
    newImg.src =
      "https://img.freepik.com/free-photo/curious-girl-home-clothes-posing-floor-indoor-photo-brunette-pretty-woman_197531-14050.jpg";
    newFlag = flag;
  } else {
    newImg.src =
      "https://www.shutterstock.com/image-photo/young-sensual-model-girl-pose-600w-139435697.jpg";
    newFlag = true;
  }
});
