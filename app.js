const secHand = document.querySelector('.sec-hand');
const minHand = document.querySelector('.minute-hand');
const hourHand = document.querySelector('.hour-hand');
const clockMarks = document.querySelector('.marks');
const smallmarks = document.querySelector('.small_marks')

function setDate() {
  const now = new Date();
  const sec = now.getSeconds();
  const min = now.getMinutes();
  const hour = now.getHours();
  const secDeg = ((sec / 60) * 360) + 90;
  const minDeg = ((min / 60) * 360) + 90;
  const hourDeg = (((hour % 12) + min / 60) / 12) * 360 + 90;
  secHand.style.transform = `rotate(${secDeg}deg)`;
  minHand.style.transform = `rotate(${minDeg}deg)`;
  hourHand.style.transform = `rotate(${hourDeg}deg)`;
}
//used to add the marks of numbers on the clock
document.addEventListener('DOMContentLoaded', () => {
  if (clockMarks) {
    for (let i = 0; i < 12; i++) {
      const div = document.createElement('div');
      div.className = 'mark';
            div.style.transform = `rotate(${i * 30}deg) translateY(-270px)`;
      clockMarks.appendChild(div);
    }
  }
  if(smallmarks){
    for (let i = 0; i < 60; i++){
        const div = document.createElement('div');
        div.className = 'small_mark';
        div.style.transform = `rotate(${i * 6}deg) translateY(-268px)`;
        smallmarks.appendChild(div);
        if(i%5 == 0){
            div.style.background = 'black';
        }
    }
  }

  setDate();
  setInterval(setDate, 1000);
});