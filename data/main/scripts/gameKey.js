document.addEventListener("keydown",function (e) {
      if (e.key == "p") {
           document.getElementById("button-motor").onclick();
      }

      // traction

      if (e.key == " " || e.key == "w") {
            update_aws()
            train_buttonPress();
      }

      if (e.key == "a") {
            document.getElementById("button-bell").onpointerdown();
            document.getElementById("button-bell").onpointerleave();          
      }

      if (e.key == "ArrowUp") {
            document.getElementById("manipulator-button-up").onclick()
      }
      
      if (e.key == "ArrowDown") {
            document.getElementById("manipulator-button-down").onclick()
      }

      // extrat command 
      
      
      if (e.key == "d") {
            if (!game.train.doors.both) {
                  document.getElementById("doorsOpen-button").onclick();
            } else {
                  document.getElementById("doorsClose-button").onclick();
            }
      }
})

document.addEventListener("keypress",function (e) {
      if (e.key == "z") {
            document.getElementById("button-doorswarn").onpointerdown()
      }
})

document.addEventListener("keyup",function (e) {
      if (e.key == "z") {
            document.getElementById("button-doorswarn").onpointerleave()
      }
})