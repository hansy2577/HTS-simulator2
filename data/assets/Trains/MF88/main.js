var path = "assets/Trains/MF77";
console.log("hello word !, current stock name is:"+game.choiseTrain);

requestAnimationFrame(MF77_audio);

function MF77_audio() {
    if /* speed limiter | yes it sad*/  ((game.train.speed * 4) >= 45) {
        traction.moveValue -= 0.01;
    }

    requestAnimationFrame(MF77_audio);
}