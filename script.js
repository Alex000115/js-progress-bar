let width = 0;
let timer;

function start(){
  clearInterval(timer);
  width = 0;
  document.getElementById('bar').style.width = '0%';

  timer = setInterval(()=>{
    if(width >= 100){
      clearInterval(timer);
    }else{
      width++;
      document.getElementById('bar').style.width = width + '%';
    }
  },50);
}
