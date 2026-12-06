var motor = document.createElement("img");
motor.src = "main/images/G-motor.png";
motor.style.zIndex = "5";
motor.style.top = "643px";
motor.style.left = "230px";
motor.style.position = "absolute";
motor.id = "button-motor";
motor.style.scale = "0.19";
motor.onclick = function () {
      train_buttonPress();

      if (!game.train.motor && game.train.speed <= 0.2) {
            game.train.motor = true;
            motor_onPlay();
            train_changeSprite(game.train.json.sprites.body[0][0]);
            motor.style.filter = "brightness("+200+"%)";
      } else {
            game.train.motor = false;
            motor_onStop();
            train_changeSprite(game.train.json.sprites.body[0][1]);
            motor.style.filter = "brightness("+100+"%)";
      }
}
document.getElementById("gui-button").appendChild(motor)



var doorswarn = document.createElement("img");
doorswarn.src = "main/images/G-warnDoors.png";
doorswarn.style.zIndex = "5";
doorswarn.style.position = "absolute";
doorswarn.style.top = "643px";
doorswarn.style.left = "320px";
doorswarn.id = "button-doorswarn";
doorswarn.style.scale = "0.19";
doorswarn.style.filter = "brightness("+50+"%)";
doorswarn.onpointerdown = function () {
      train_buttonPress();

      game.train.warnDoors = true;
      doorswarn.style.filter = "brightness("+150+"%)";
      console.log(game.train.warnDoors)
}

doorswarn.onpointerup = function() {
      train_buttonPress();

      doorswarn.style.filter = "brightness("+100+"%)";
      setTimeout(() => {
            game.train.warnDoors = false;
            doorswarn.style.filter = "brightness("+50+"%)";
      },700)
}
document.getElementById("gui-button").appendChild(doorswarn)



var bell = document.createElement("img");
bell.src = "main/images/G-bell.png";
bell.style.zIndex = "5";
bell.style.position = "absolute";
bell.style.top = "685px";
bell.id = "button-bell"
bell.style.left = "320px";
bell.style.scale = "0.19";
bell.style.filter = "brightness("+50+"%)";
bell.onpointerdown = function () {
      train_bell()
      bell.style.filter = "brightness("+110+"%)";
}

bell.onpointerup = function() {
      //train_buttonPress();
      bell.style.filter = "brightness("+50+"%)";
}
document.getElementById("gui-button").appendChild(bell)

var lightOut = document.createElement("img");
lightOut.src = "main/images/G-light.png";
lightOut.style.zIndex = "5";
lightOut.style.position = "absolute";
lightOut.style.top = "685px";
lightOut.style.left = "363px";
lightOut.style.scale = "0.19";
lightOut.style.filter = "brightness("+50+"%)";
lightOut.onpointerdown = function () {

      lightOut.style.filter = "brightness("+110+"%)";
}

lightOut.onpointerup = function() {
      //train_buttonPress();
      lightOut.style.filter = "brightness("+50+"%)";
}
document.getElementById("gui-button").appendChild(lightOut)


var audio = document.createElement("img");
audio.src = "main/images/G-audio2.png";
audio.style.zIndex = "5";
audio.style.position = "absolute";
audio.style.top = "685px";
audio.style.left = "433px";
audio.style.scale = "0.19";
audio.style.filter = "brightness("+50+"%)";
audio.onpointerdown = function () {
      audio.style.filter = "brightness("+110+"%)";
      train_playCustomAudio(1)
}

audio.onpointerup = function() {
      audio.style.filter = "brightness("+50+"%)";
}
document.getElementById("gui-button").appendChild(audio)



var audio2 = document.createElement("img");
audio2.src = "main/images/G-audio1.png";
audio2.style.zIndex = "5";
audio2.style.position = "absolute";
audio2.style.top = "643px";
audio2.style.left = "433px";
audio2.style.scale = "0.19";
audio2.style.filter = "brightness("+50+"%)";
audio2.onpointerdown = function () {
      train_playCustomAudio(0)
      audio2.style.filter = "brightness("+110+"%)";
}

audio2.onpointerup = function() {
      audio2.style.filter = "brightness("+50+"%)";
}
document.getElementById("gui-button").appendChild(audio2);




var doorsOpen = document.createElement("img")
doorsOpen.style.zIndex = "5";
doorsOpen.src = "main/images/G-doorsO.png";
doorsOpen.style.top = "643px"
doorsOpen.style.position = "absolute";
doorsOpen.style.left = "275px";
doorsOpen.style.scale = "0.19";
doorsOpen.style.filter = "brightness("+50+"%)";
doorsOpen.id = "doorsOpen-button";
doorsOpen.onclick = function () {
      train_buttonPress();
      
      if (game.train.motor && !game.train.doors.both) {
            game.train.doors.both = true;
            game.train.canMove = false;
            doorsOpen.style.filter = "brightness("+150+"%)";
            doorsClose.style.filter = "brightness("+50+"%)";
            
            train_openDoors();
      }
}
document.getElementById("gui-button").appendChild(doorsOpen)





var doorsClose = document.createElement("img")
doorsClose.style.zIndex = "5";
doorsClose.src = "main/images/G-doorsC.png";
doorsClose.style.position = "absolute";
doorsClose.style.top = "685px";
doorsClose.style.filter = "brightness("+50+"%)";
doorsClose.style.left = "275px";
doorsClose.style.scale = "0.19";
doorsClose.id = "doorsClose-button"
doorsClose.onclick = function() {
      train_buttonPress();
      
      if (game.train.motor && game.train.doors.both) {
            game.train.doors.both = false;
            game.train.canMove = true;
            doorsOpen.style.filter = "brightness("+50+"%)";
            doorsClose.style.filter = "brightness("+150+"%)";
            
            train_closeDoors();
      }
}
document.getElementById("gui-button").appendChild(doorsClose);


var notUse0 = document.createElement("img")
notUse0.style.zIndex = "5";
notUse0.src = "main/images/G-null.png";
notUse0.style.position = "absolute";
notUse0.style.top = "642px";
notUse0.style.filter = "brightness("+50+"%)";
notUse0.style.left = "362px";
notUse0.style.scale = "0.19";
notUse0.id = "notUse0";
notUse0.onclick = function() {
      train_buttonPress();
}
document.getElementById("gui-button").appendChild(notUse0);



var notUse1 = document.createElement("img")
notUse1.style.zIndex = "5";
notUse1.src = "main/images/G-null.png";
notUse1.style.position = "absolute";
notUse1.style.filter = "brightness("+50+"%)";
notUse1.style.top = "684px";
notUse1.style.left = "229px";
notUse1.style.scale = "0.19";
notUse1.id = "notUse1";
notUse1.onclick = function() {
      train_buttonPress();
}
document.getElementById("gui-button").appendChild(notUse1);



var AWSS = document.createElement("img")
AWSS.src = "main/images/aws/N.png"
AWSS.style.zIndex = "5";
AWSS.id = "aws";
AWSS.style.top = "650px"
AWSS.style.position = "absolute";
AWSS.style.left = "50px";
AWSS.style.scale = "0.5";
AWSS.onclick = function () {
      train_buttonPress();
      update_aws();
}
document.getElementById("gui-button").appendChild(AWSS);

/* gui modifier */

function loadModifiedGui() {
      if (game.gui.json !== null) {
            if (game.gui.json.center.backgroundColor !== "") {
                  document.getElementById("gui-main2").style.backgroundColor = game.gui.json.center.backgroundColor[0];
                  document.getElementById("gui-main2").style.border = "3px solid "+game.gui.json.center.backgroundColor[1];
            }
            
            if (game.gui.json.center.padding !== "") {
                  document.getElementById("gui-main2").style.padding = game.gui.json.center.paddding;
            }

            if (game.gui.json["speed-center"].backgroundColor !== "") {
                  document.getElementById("gui-main").style.backgroundColor = game.gui.json["speed-center"].backgroundColor[0];
                  document.getElementById("gui-main").style.border = "3px solid "+game.gui.json["speed-center"].backgroundColor[1];
            }

            if (game.gui.json["speed-center"].padding !== "") {
                  document.getElementById("gui-main").style.padding = game.gui.json["speed-center"].paddding;
            }
      }
      
      if (game.gui.json["is-BackgroundImages"]) {
            var iG = document.createElement("img");
            iG.src = game.train.path+game.gui.json["backgroundImages"][0]
            iG.style.cssText = "position: absolute; z-index: 1; left:"+game.gui.json["backgroundImages"][1].x+"px; top:"+game.gui.json["backgroundImages"][1].y+"px; scale: "+game.gui.json["backgroundImages"][1].scale+";";
            iG.onerror = function () {
                  console.info("fail to load cabine images at '"+game.train.path+game.gui.json["backgroundImages"][0]+"' \n at GUI.js")
            }
            
            for (var i = 0; i < document.getElementById("gui").childElementCount; i++) {
                  document.getElementById("gui").children[i].style.visibility = "hidden";
            }
            
            document.getElementById("gui").appendChild(iG)
      }
      
      document.getElementById("gui").style.scale = 1;
}


function newStationTextSwitch() {
      setTimeout(() => {
            doc_Get("NewStation").style.visibility = "visible";
            doc_Get("NewStation2").style.visibility = "hidden";
            setTimeout(() => {
                  doc_Get("NewStation2").style.visibility = "visible";
                  doc_Get("NewStation").style.visibility = "hidden";
                  newStationTextSwitch()
            }, 4000)
      },4000)
}
newStationTextSwitch()