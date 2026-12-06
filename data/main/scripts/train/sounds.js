let songs = {
  allaudioStartUp: false,
  _audioLoad: false,
  allaudioPlaying: false,
  ambiance: null,
  startAmb: null,
  buzzer: null,
  ambiance2: null,
  ambianceBrack: null,
  doorsO: null,
  startTraction: null,
  stopTraction: null,
  doorsC: null,
  customAudio: [null, null, null],
  stopTraction: null,
};

function errorAudio(name) {
  console.error("fail to load audio '" + name + "'");
}

function loadMotor() {
  songs.ambiance = new Audio(game.train.path + game.train.motorJson["motor audio"].ambiance[0]);
  songs.ambiance.autoplay = true;
  songs.ambiance.loop = true;

  songs.startAmb = new Audio(game.train.path + game.train.motorJson["motor audio"]["start-audio"][0]);
  songs.startAmb.loop = true;

  songs.startTraction = new Audio(game.train.path + game.train.motorJson["motor audio"]["traction-start-audio"][0]);
  songs.startTraction.volume = game.train.motorJson["motor audio"]["traction-start-audio"][1].volume;

  songs.stopTraction = new Audio(game.train.path + game.train.motorJson["motor audio"]["traction-stop-audio"][0]);
  songs.stopTraction.volume = game.train.motorJson["motor audio"]["traction-stop-audio"][1].volume;

  songs.ambianceL = new Audio(game.train.path + game.train.motorJson["motor audio"]["loop-ambiance"][0]);
  songs.ambianceL.loop = true;
  songs.ambianceL.autoplay = true;

  songs.buzzer = new Audio(game.train.path +game.train.motorJson["motor audio"].events["warn-doors"][0]);
  songs.buzzer.loop = true;
  songs.buzzer.volume = 0.01;
  songs.buzzer.play()

  songs.customAudio[0] = new Audio(game.train.path +game.train.motorJson["motor audio"].events["custom-audio"][0][0]);

  songs.customAudio[1] = new Audio(
    game.train.path +
    game.train.motorJson["motor audio"].events["custom-audio"][1][0]
  );
  //songs.customAudio[1].error = function () { errorAudio("custom audio 1",songs.ambiance.error.message); }

  songs.customAudio[2] = new Audio(
    game.train.path +
    game.train.motorJson["motor audio"].events["custom-audio"][2][0]
  );
  //songs.customAudio[2].error = function () { errorAudio("custom audio 2",songs.ambiance.error.message); }

  songs.ambiance2 = new Audio(
    game.train.path + game.train.motorJson["motor audio"].ambiance2[0]
  );
  songs.ambiance2.loop = true;
  //songs.ambiance2.error = function () { errorAudio("ambiance2",songs.ambiance.error.message); }

  songs.doorsO = new Audio(
    game.train.path +
    game.train.motorJson["motor audio"].events["open-doors"][0]
  );
  songs.doorsO.volume =
    game.train.motorJson["motor audio"].events["open-doors"][1].volume;
  //songs.doorsO.error = function () { errorAudio("open doors",songs.ambiance.error.message); }

  songs.doorsC = new Audio(
    game.train.path +
    game.train.motorJson["motor audio"].events["close-doors"][0]
  );
  songs.doorsC.volume =
    game.train.motorJson["motor audio"].events["close-doors"][1].volume;
  //songs.doorsC.error = function () { errorAudio("close doors",songs.ambiance.error.message); }

  songs.ambianceBrack = new Audio(
    game.train.path + game.train.motorJson["motor audio"]["brack-ambiance"][0]
  );
  songs.ambianceBrack.volume = 0.01;
  songs.ambianceBrack.loop = true;
  //songs.ambianceBrack.error = function () { errorAudio("ambiance brack",songs.ambiance.error.message); };

  if (game.train.motorJson["motor audio"]["loop-ambiance"][1]["allow autoplay"]) {
    songs.ambianceL.play();
  }

  songs._audioLoad = true;
  console.log("motor loaded !")
}

var warn = 0;
function LM_loop() {
  if (songs._audioLoad && game.train.motor) {
    if (game.train.warnDoors && warn == 0) {
      songs.buzzer.volume = 1;
      warn = 1;
    } else if (!game.train.warnDoors && warn == 1) {
      songs.buzzer.volume = 0.01;
      warn = 0;
    }
  }

  if (game.train.speed >= 0.2) {
    if (game.train.speed <=game.train.motorJson["motor audio"]["start-audio"][1]["max-speed"]) { 
      if (game.train.motorJson["motor audio"]["start-audio"][1]["disable onTration"]) {
        // if disble onTraintion on

        if (!game.train.manipulatorSpeedIn == 0) {
          songs.startAmb.volume =
            game.train.motorJson["motor audio"]["start-audio"][1].volume;
        } else {
          songs.startAmb.volume = 0.01;
        }
      } else {
        // if disble onTraintion off

        songs.startAmb.volume =
          game.train.motorJson["motor audio"]["start-audio"][1].volume;
      }
    } else {
      songs.startAmb.volume = 0.01;
    }

    if (game.train.motorJson["motor audio"]["start-audio"][1]["allow pitch"][0] && game.train.speed * game.train.motorJson["motor audio"]["start-audio"][1]["allow pitch" ][1] >= 0.2) {
      songs.startAmb.playbackRate =
        game.train.speed *
        0.8 *
        game.train.motorJson["motor audio"]["start-audio"][1]["allow pitch"][1];
      songs.startAmb.preservesPitch = false;
    }

    if (game.train.manipulatorSpeedIn <= -1) {
      songs.ambianceBrack.volume =
        game.train.motorJson["motor audio"]["brack-ambiance"][1].volume;
    } else {
      songs.ambianceBrack.volume = 0.01;
    }

    /* ambiance */

    if (
      game.train.motorJson["motor audio"].ambiance[1]["allow pitch"][0] &&
      game.train.speed *
      game.train.motorJson["motor audio"].ambiance[1]["allow pitch"][1] >=
      0.2
    ) {
      songs.ambiance.playbackRate =
        game.train.speed *
        0.8 *
        game.train.motorJson["motor audio"].ambiance[1]["allow pitch"][1];
      songs.ambiance.preservesPitch = false;
    }

    if (
      !game.train.motorJson["motor audio"].ambiance[1][
      "allow volumeManipulatorSync"
      ]
    ) {
      if (game.train.manipulatorSpeedIn == 0) {
        songs.ambiance.volume = 0.01;
      }
    }

    if (
      game.train.motorJson["motor audio"].ambiance[1][
      "allow volumeManipulatorSync"
      ]
    ) {
      if (game.train.manipulatorSpeedIn == 1) {
        songs.ambiance.volume =
          game.train.motorJson["motor audio"].ambiance[1]["volume"] * 0.3;
      }

      if (game.train.manipulatorSpeedIn == 2) {
        songs.ambiance.volume =
          game.train.motorJson["motor audio"].ambiance[1]["volume"] * 0.5;
      }

      if (game.train.manipulatorSpeedIn == 3) {
        songs.ambiance.volume =
          game.train.motorJson["motor audio"].ambiance[1]["volume"];
      }

      if (game.train.manipulatorSpeedIn <= 0) {
        songs.ambiance.volume =
          game.train.motorJson["motor audio"].ambiance[1]["volume"] * 0.5;
      }
    }

    /* ambiance2 */

    if (game.train.motorJson["motor audio"].ambiance2[1]["allow pitch"][0] && (game.train.speed / 2) * game.train.motorJson["motor audio"].ambiance2[1]["allow pitch"][1] - 0.05 >= 0.2) {
      songs.ambiance2.playbackRate = (game.train.speed / 2) * game.train.motorJson["motor audio"].ambiance2[1]["allow pitch"][1] - 0.05;
      songs.ambiance2.preservesPitch = false;
    }

    if (
      !game.train.motorJson["motor audio"].ambiance2[1][
      "allow volumeManipulatorSync"
      ]
    ) {
      if (game.train.manipulatorSpeedIn == 0) {
        songs.ambiance2.volume = 0.01;
      }
    }

    if (game.train.motorJson["motor audio"].ambiance2[1]["allow volumeManipulatorSync"]) {
      if (game.train.manipulatorSpeedIn == 1) {
        songs.ambiance2.volume =
          game.train.motorJson["motor audio"].ambiance2[1]["volume"] * 0.3;
      }

      if (game.train.manipulatorSpeedIn == 2) {
        songs.ambiance2.volume =
          game.train.motorJson["motor audio"].ambiance2[1]["volume"] * 0.5;
      }

      if (game.train.manipulatorSpeedIn == 3) {
        songs.ambiance2.volume =
          game.train.motorJson["motor audio"].ambiance2[1]["volume"];
      }

      if (game.train.manipulatorSpeedIn <= 0) {
        songs.ambiance2.volume =
          game.train.motorJson["motor audio"].ambiance2[1]["volume"] * 0.5;
      }
    }
  } else {
    songs.ambianceBrack.volume = 0.01;
    songs.ambiance.volume = 0.01;
    songs.ambiance2.volume = 0.01;
    songs.startAmb.volume = 0.01;
  }
  requestAnimationFrame(LM_loop);

  if ((game.train.speed * 4) <= 0.1) {
    songs.stopTraction.volume = 0;
  } else {
    songs.stopTraction.volume = 1;
  }
}

function motor_onPlay() {
  // play all songs
  
  songs.ambianceBrack.play();
  songs.startAmb.play();
  songs.ambiance.play();
  songs.ambiance2.play();

  songs.ambianceL.play();

  songs.ambianceL.volume = game.train.motorJson["motor audio"]["loop-ambiance"][1].volume;
}

function motor_onStop() {
  // stop all songs

  songs.ambianceBrack.pause();
  songs.startAmb.pause();
  songs.ambiance.pause();
  songs.ambiance2.pause();
  if (!game.train.motorJson["motor audio"]["loop-ambiance"][1]["only motor on"]) {
    songs.ambianceL.pause();
  }
}

function train_openDoors() {
  songs.doorsO.play();
}

function train_bell() {
  new Audio(game.train.path + game.train.motorJson["motor audio"].events["bell"][0]).play();
}

function train_closeDoors() {
  songs.doorsC.play();
}

function train_buttonPress() {
  var b = new Audio(game.train.path +game.train.motorJson["motor audio"].events["button-press"][0]);
  b.volume = game.train.motorJson["motor audio"].events["button-press"][1].volume;
  b.play();
}

var inB = 0;
function train_ManipulatorButtonPress() {
  var b = new Audio(game.train.path + game.train.motorJson["motor audio"].events["manipulator-change"][0]);
  b.volume = game.train.motorJson["motor audio"].events["manipulator-change"][1].volume;
  b.play();

  /* traction-start audio */

  if (!game.train.doors.both) {
    if (game.train.manipulatorSpeedIn >= 1 && game.train.manipulatorSpeedIn <= 2 && game.train.speed * 4 <= 0.5) {
      // start/reset audio full traction
      songs.startTraction.play();
      songs.startTraction.currentTime = 0;
    }

    if (game.train.manipulatorSpeedIn >= 1 && game.train.manipulatorSpeedIn <= 2 && game.train.speed * 4 >= 0.5 && game.train.speed * 4 <= 15) {
      // resume audio full traction
      songs.startTraction.play();
    }

    if (game.train.manipulatorSpeedIn <= 1 && game.train.speed * 4 >= 0.5) {
      songs.startTraction.pause();
    }
  }

  /* traction-stop audio */

  if (game.train.manipulatorSpeedIn <= 0 && (game.train.speed * 4) >= 10) {
    // start/reset audio full traction

    songs.stopTraction.volume = 1;
    songs.stopTraction.play();
    songs.stopTraction.currentTime = 0;
  }

  if (game.train.manipulatorSpeedIn >= -1 && game.train.speed * 4 >= 0.5) {
    songs.stopTraction.pause();
    songs.stopTraction.volume = 1;
  }

  if (inB == 0 && game.train.manipulatorSpeedIn <= 0) {
    inB = 1;
  }

  if (game.train.manipulatorSpeedIn >= 0 && game.train.manipulatorSpeedIn <= 1) {
    inB = 0;

    var f = new Audio(game.train.path + game.train.motorJson["motor audio"].events["disable-brack"][0]);
    f.volume = game.train.motorJson["motor audio"].events["disable-brack"][1].volume;
    f.play();
  }

  if (game.train.manipulatorSpeedIn <= -3) {
    var c = new Audio(game.train.path + game.train.motorJson["motor audio"].events["urgencyBrack-press"][0]);
    c.volume = game.train.motorJson["motor audio"].events["urgencyBrack-press"][1].volume;
    c.play();
  }
}

function train_playCustomAudio(type) {
  songs.customAudio[type].play();
}
