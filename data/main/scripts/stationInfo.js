function SI_init() {
    var x = 150;
    var stationL = 0;

    var iconLigne = document.createElement("img");
    iconLigne.style.cssText = `
        position: absolute;
        left: 0px;
        top: 5px;
        width: 25px;
        opacity: 0.9;
    `
    iconLigne.src = "assets/Maps/"+game.choiseMaps+"/logo/"+game.ligne.json.icon;
    document.getElementById("gui").appendChild(iconLigne);

    var stationBar = document.createElement("div");
    stationBar.style.cssText = `
        position: absolute;
        left: 130px;
        top: 13px;
        width: 10px;
        height: 5px;
        opacity: 0.5;
        background-color: `+game.ligne.json.color+`;
        border-radius: 5px;
    `
    document.getElementById("gui").appendChild(stationBar);

    for (let i = 0; i < game.ligne.json.station.length; i++) {
        if (game.ligne.json.station[i][0][0] !== "#") {

            stationBar.style.width = (stationL+50)+"px";
            iconLigne.style.left = (stationL+200)+"px";
            stationL += 70;
        }
    }

    for (let i = 0; i < game.ligne.json.station.length; i++) {
        if (game.ligne.json.station[i][0][0] !== "#") {
            var station = document.createElement("div");
            station.id = "SIBAR-"+game.ligne.json.station[i][1];
            station.style.cssText = `
                position: absolute;
                left: `+x+`px;
                top: 10px;
                width: 10px;
                height: 10px;
                border: 2px solid white;
                background-color: `+game.ligne.json.color+`;
                border-radius: 10px;
            `
            document.getElementById("gui").appendChild(station);

            var stationText = document.createElement("div");
            stationText.style.cssText = `
                position: absolute;
                left: `+(x-20)+`px;
                top: 40px;
                width: 100px;
                transform: rotate(30deg);
                height: 10px;
                scale: 0.8;
            `
            stationText.innerText = game.ligne.json.station[i][1]
            document.getElementById("gui").appendChild(stationText);

            x += 70;
        }
    }

    var currentSta = null;
    setInterval(() => {
        document.getElementById("SIBAR-"+game.ligne.json.station[game.maps.nextStation][1]).style.opacity = 0.8;
        document.getElementById("SIBAR-"+game.ligne.json.station[game.maps.nextStation][1]).style.scale = 1.2;
        document.getElementById("SIBAR-"+game.ligne.json.station[game.maps.nextStation][1]).style.filter = "brightness("+50+"%)";
        currentSta = "SIBAR-"+game.ligne.json.station[game.maps.nextStation][1];

        setTimeout(() => {
            document.getElementById(currentSta).style.filter = "brightness("+100+"%)";
            document.getElementById(currentSta).style.opacity = 1;
            document.getElementById(currentSta).style.scale = 1;
        },1000)
    },2000)
}