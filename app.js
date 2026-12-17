const Random = () => {

    let btnno = document.getElementById('btnno');

    let x = Math.floor(Math.random() * 20) * 10;
    let y = Math.floor(Math.random() * 20) * 20;

    btnno.style.position = "absolute";
    btnno.style.top = x + "px";
    btnno.style.left = y + "px";

}

const yes = () => {
    window.location.href = "https://www.youtube.com/watch?v=JjhECVAurAw&list=RDJjhECVAurAw&start_radio=1";
}