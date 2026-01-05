let characterFrame = 0;

function moveCharacters(){
    player.src = `img/Goblin/Idle/0_Goblin_Idle_${characterFrame}.png`;
    characterFrame++;
    if(characterFrame == 16){
        characterFrame = 1;
    }
}

setInterval(moveCharacters, 100)

document.addEventListener("click", function(e) {
    const posx = e.clientX;
    const posy = e.clientY;

    const img = document.getElementById("player");

    // Bildgröße ermitteln
    const width = img.offsetWidth;
    const height = img.offsetHeight;

    // Bildmitte auf Klickpunkt setzen
    img.style.left = (posx - width / 2) + "px";
    img.style.top = (posy - height / 2) + "px";

    console.clear();
    console.table([{ X: posx, Y: posy }]);
});