function timer_init(startValue) {
    game.train.timer = startValue;

    setInterval(() => {
        document.getElementById("timerDel").innerText = "delay: "+game.train.timer;
        game.train.timer -= 1;
    }, 1100);
}

function timer_add(value) {
    game.train.timer += value;
    document.getElementById("timerDel").innerText = "delay: "+game.train.timer;
}