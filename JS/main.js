const animateIn = 'animate__fadeIn';
const animateOut = 'animate__fadeOut';
const resetBtn = document.querySelector("#resetBtn")
const key = document.querySelector(".key")
const keys = ["KeyA", "KeyS", "KeyD", "KeyF", "KeyJ", "KeyK", "KeyL", "Semicolon", "KeyQ", "KeyW"];
let currentIndex = 0;

document.addEventListener('keypress', (event) => {
  event.preventDefault();
})
document.addEventListener("keydown", onKeyDownCheckBtn);
document.addEventListener("click", onClickResetGame) 


function onKeyDownCheckBtn(event) {
  if(currentIndex <= 9) {
        if(keys[currentIndex] === event.code) {
      PNotify.success({
        text: `Ви вгадали кнопку ${keys[currentIndex]}`
      });   
      key.innerHTML = keys[currentIndex];
      console.log(currentIndex);
      currentIndex += 1;
      console.log(currentIndex);
    } else {
      PNotify.error({
        text: `Невірно!`
      });
    }
  } else {
      PNotify.error({
        text: `Ви вгадали все, натисніть reset кнопку!`
      });
    // PNotify.notice({
    //   text: 'Ви вгадали всі клавіші!',
    //   modules: new Map([
    //     ...PNotify.defaultModules,
    //     [PNotifyAnimate, { inClass: animateIn, outClass: animateOut }]
    //   ])
    // });
  }
}

function onClickResetGame(event) {
  if(event.target.nodeName !== "BUTTON") { return }
  currentIndex = 0;
  key.innerHTML = keys[0];
}



