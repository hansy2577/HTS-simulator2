let aws_timer = 0;

requestAnimationFrame(aws_loop);

setInterval(() => {
  if ((game.train.speed*4) >= 5 && aws_timer <= 6 && game.train.manipulatorSpeedIn >= -1) {
    // active timer
    
    aws_timer++;
    if (doc_Get("aws").src !== "main/images/aws/N.png" && aws_timer <= 3) {
      doc_Get("aws").src = "main/images/aws/N.png";
    }
  } else {
    // when train do nothing
    
    if (doc_Get("aws").src !== "main/images/aws/off.png") {
      doc_Get("aws").src = "main/images/aws/off.png";
    }
  }
  
  if ((game.train.speed*4) <= 5) {
    // when on idle
    aws_timer = 0;
  }
  
  if (aws_timer == 6 && game.train.manipulatorSpeedIn !== -4) {
    // aws activate !
    
    game.train.manipulatorSpeedIn = -4;
    traction.value = -4
    
    train_ManipulatorButtonPress()
    new Audio("main/sounds/AWS braking.wav").play();
  }
  
  if (aws_timer == 3) {
    // aws warning
    
    doc_Get("aws").src = "main/images/aws/M.png";
    new Audio("main/sounds/AWS good.wav").play();
    
    setTimeout(() => {
      new Audio("main/sounds/AWS good.wav").play();
    },(Math.random() * 200)+100)
  }
},2500)


function update_aws() {
  aws_timer = 0;
  doc_Get("aws").src = "main/images/aws/N.png";
}

function aws_loop() {
  if (aws_timer >= 6) {
    game.train.manipulatorSpeedIn = -4;
    traction.value = -4;
    
    if (doc_Get("aws").src !== "main/images/aws/A.png") {
      doc_Get("aws").src = "main/images/aws/A.png";
    }
  }
  
  requestAnimationFrame(aws_loop)
}

