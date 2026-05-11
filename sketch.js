let video;
let settingsiconImage;
let flashiconImage;
let xiconImage;
let bommerangiconImage;
let gridiconImage;
let downarrowiconImage;
let instagrambottonbarImage;

let IsntExperienceImage;
let screenthree_untexturedImage;
let bottombarImage;
let bottom2transImage;
let boatspfpImage;


let capturedImage;
let state = "live"; // screen 01: webcam, 02: positivity comment screen , 03: explanation and statistics , 04: mean. horrible commens screen, 05:final statisics,effects and outcome of the installtion

// Button nagivations
let captureButton, nextButton, retakeButton, restartButton;

// screen two positivity comments
let niceComments = [
  {user: "smilesbysarah", text: "Amazing photo! 😍"},
  {user: "pedro.88", text: "Looking great!"},
  {user: "marie_johnson05", text: "Awesome shot!"}
];

//screen four negative comments
let meanComments = [
  {user: "secretaccount", text: "Hmm… not your best 😅"},
  {user: "alex.levy54", text: "Really?"},
  {user: "troll99", text: "Try again next time!"}
];
function preload() {
  
  //preload images for design graphics 
  
  //SCREEN ONE
    //settings icon  
    settingsiconImage = loadImage("settingsicon.png");
  
  //flash icon  
  flashiconImage = loadImage("flashicon.png");
  
  //x icon  
  xiconImage = loadImage("xicon.png");
  
   //bommerang icon  
  bommerangiconImage = loadImage("bommerangicon.png");
  
  
   //layout icon  
 gridiconImage = loadImage("gridicon.png");
  
  
     //downarrow icon  
  downarrowiconImage = loadImage("downarrowicon.png");
  
  //bottom bar instagram icon  
  instagrambottonbarImage = loadImage("instagrambottonbar.png");
  
  //SCREEN TWO
  //pfp1
  
  
  //bottom runner transparent version
  bottom2transImage = loadImage("bottom2trans.png")
  
  //bottom runner
  bottombarImage = loadImage("bottombar.jpg");
  
  //boats pfp/ logo
  boatspfpImage = loadImage("boatspfp.png");
  
 
  //Screen THREE
  // this isnt everyones experience image
   IsntExperienceImage = loadImage("IsntExperience.png");
  
  // this isnt everyones experience image
   IsntExperienceImage = loadImage("screenthree_untextured.png");


  
  
}
function setup() {
  createCanvas(540, 700);

  // live video web  setup
  video = createCapture(VIDEO);
  video.size(540, 700);
  video.hide();
  
 //BUTTONS

  // Screen 1: Take Photo/Selfie BUTTON
  
  //TEXT: what the button says 
  captureButton = createButton("Take Selfie");
  
  // POSITION: where 'take selfie' is positioned on the screen 
  captureButton.position(10, height + 10);
  
  // ACTION: action that allows photo to be takesn on screen one
  captureButton.mousePressed(takePhoto);
  
  //screen 2 : positivity cimmets 
  
 //TEXT: what the button says 
  nextButton = createButton("Next");
  
  // POSITION: where 'next' is positioned on the screen
  nextButton.position(10, height + 10);
  
   // ACTION: action that lets the user navigate to the next screen
  nextButton.mousePressed(nextScreen);
  nextButton.hide();

  
  // this allows the installation to run again
 retakeButton = createButton("Retake");
  
 
  //retakeButton.position(110, height + 10);
    //retakeButton.mousePressed(retakePhoto);
  //retakeButton.hide();
  
  //FINAL SCREEN, restart

 //TEXT: what the button says 
  restartButton = createButton("Restart");
  
    // POSITION: where 'next' is positioned on the screen
  
  restartButton.position(10, height + 10);
  
    // ACTION: what action is done, for this button to work
  restartButton.mousePressed(restart);
  restartButton.hide();
}



function draw() {
  background(240);
  
  //to let me see co-ordinates, to position elements correctly 
  print(mouseX, mouseY); 
  
  //everything inside the screen no. to the closed '}', stays only to that screen.
  
  //screen one draw here 
  if (state === "live") {
    // Show live webcam
    image(video, 0, 0, width, height);
    captureButton.show();
    nextButton.hide();
    retakeButton.hide();
    restartButton.hide();
    
    //SCREEN ONE DRAW 
    
    //settings icon
       image(settingsiconImage, 30,32, 35, 35);
    
    //flash icon
       image(flashiconImage, 260,32, 35, 35);
    
    //x icon
       image(xiconImage, 470,32, 35, 35);
    
    // left side grpahics
    // aa 'create'
    fill('white');
 textSize(20);
 text("Aa", 30,240); 
        //bommerang icon
       image(bommerangiconImage, 26,260, 35, 35);

     //grid icon
       image(gridiconImage, 19,310, 55, 35);
    
     //downarrow icon
       image(downarrowiconImage, 16,350, 55, 35);
    
      //bottom instagram bar icon
       image(instagrambottonbarImage, 0,621, 550, 90);

    //photobutton
    stroke('rgb(78,74,74)')
       ellipse( 281, 580, 55, 55 )
    ellipse( 281, 580, 45, 45 )
  } 
  
  //screen two
  else if (state === "nice") {
    drawSocialMediaScreen(capturedImage, niceComments);
    captureButton.hide();
    nextButton.show();
    retakeButton.hide();
    restartButton.hide();
    
   // SCREEN TWO INSTAGRAM COMMENT SECTION 
    
  
    
    //bottom comment background
    fill('rgb(51,46,46)')
    rect(0,298, 600,400)
    
    //bottom bar 
    // image(bottombarImage,  0,610, 550, 90);
    
    //bottom bar  transparent version
     //image(bottom2transImage,  0,600, 550, 90);
    
    //boats pfp bottom bar runner
    image(boatspfpImage, 45,672, 80,80);
    
    
    //top profile name rectabgle
       fill('rgb(37,32,32)')
    rect(0,0, 600,50)
    
    
    //TEXT 
     fill('white');
 textSize(20);
 text("Comments", 218,318);
    
    textSize(12);
  text("For You", 24,366)
    
    //downarrow icon
       image(downarrowiconImage, 67,364, 25, 20);
    
    // above , then below, comments line
    fill('white');
    rect(243,307, 50, 2)
    fill('rgb(173,167,167)')
    rect(0,346, 600,2)
    
    
    //filter bubble// menu right hand side
    fill('white');
    ellipse( 494, 329, 4,4);
     ellipse( 502, 329, 4,4);
     ellipse( 510, 329, 4,4);
    
    //profiles one
     fill('white')
    // IMAGE HERE
   
    
    ellipse( 45,418, 25,25)
    
    fill('white');
 textSize(12);
 text("sarahpaul_02", 67, 403);
    
    textSize(15)
    text("You look gorgeous today",67, 419)
    
    textSize(10)
    text("Reply",69, 440);
    text("Hide",109 , 440)
    
    // profile three
    
    
      ellipse( 45,549, 25,25)  
    fill('white');
 textSize(12);
 text("sidbakes10", 67, 533);
    
    textSize(15)
    text("I wish I looked like you!!",67, 549)
    
    textSize(10)
    text("Reply",69, 570);
    text("Hide",109 , 570)
    
    
  
  
    //profile two
    
     ellipse( 45,489, 25,25)
     textSize(12);
 text("alexie.303", 67, 473);
    
    textSize(15)
    text("That is so your color!!",67, 489)
    
    
    
  } 
  //screen three
  else if (state === "twist") {
    drawTwistScreen();
    captureButton.hide();
    nextButton.show();
    retakeButton.hide();
    restartButton.hide();
    
  
    
    
  }
  //screen four 
  else if (state === "mean") {
    drawSocialMediaScreen(capturedImage, meanComments);
    captureButton.hide();
    nextButton.show();
    retakeButton.hide();
    restartButton.hide();
    //draw for screen four, the mean comments
     //bottom comment background
    fill('rgb(51,46,46)')
    rect(0,298, 600,400)
    
    //top profile name rectabgle
       fill('rgb(37,32,32)')
    rect(0,0, 600,50)
    
    
    //TEXT 
     fill('white');
 textSize(20);
 text("Comments", 218,318);
    
    textSize(12);
  text("For You", 24,366)
    
    //downarrow icon
       image(downarrowiconImage, 67,364, 25, 20);
    
    // above , then below, comments line
    fill('white');
    rect(243,307, 50, 2)
    fill('rgb(173,167,167)')
    rect(0,346, 600,2)
    
    
    //filter bubble// menu right hand side
    fill('white');
    ellipse( 494, 329, 4,4);
     ellipse( 502, 329, 4,4);
     ellipse( 510, 329, 4,4);
    
    //profiles one
     fill('white')
    ellipse( 45,418, 25,25)
    
    fill('white');
 textSize(12);
 text("sarahpaul_02", 67, 403);
    
    textSize(15)
    text("ewwwww",67, 419)
    
    textSize(10)
    text("Reply",69, 440);
    text("Hide",109 , 440)
    
    // profile three
    
    
      ellipse( 45,549, 25,25)  
    fill('white');
 textSize(12);
 text("sidbakes10", 67, 533);
    
    textSize(15)
    text("never leave the house like that",67, 549)
    
    textSize(10)
    text("Reply",69, 570);
    text("Hide",109 , 570)
    
    
  
  
    //profile two
    
     ellipse( 45,489, 25,25)
     textSize(12);
 text("alexie.303", 67, 473);
    
    textSize(15)
    text("embarrasing",67, 489)
  } 
  //screen five 
  else if (state === "final") {
    background(0);
    fill(255);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("How did that feel?", width / 2, height / 2);
    captureButton.hide();
    nextButton.hide();
    retakeButton.hide();
    restartButton.show();
  }
}

// Capture photo
function takePhoto() {
  capturedImage = video.get();
  state = "nice";
}

// Move to next screen
function nextScreen() {
  if (state === "nice") state = "twist";
  else if (state === "twist") state = "mean";
  else if (state === "mean") state = "final";
}

// Retake photo
function retakePhoto() {
  state = "live";
}

// Restart experience
function restart() {
  state = "live";
}

// Draw social media comment-style screen
function drawSocialMediaScreen(photo, comments) {
  background(250);

  // Calculate photo aspect ratio
  let aspect = photo.width / photo.height;
  let photoHeight = 300;
  let photoWidth = photoHeight * aspect;

  // Draw photo centered
  image(photo, (width - photoWidth)/2, 0, photoWidth, photoHeight);

  // Comments section background
  fill(255);
  rect(0, 300, width, height - 300);

  // Draw comments
  textSize(16);
  fill(0);
  let y = 320;
  for (let c of comments) {
    // Profile circle
    fill(100, 150, 240);
    ellipse(20, y + 10, 20, 20);

    // Username
    fill(0);
    textAlign(LEFT, TOP);
    textStyle(BOLD);
    text(c.user, 50, y);

    // Comment text
    textStyle(NORMAL);
    text(c.text, 50, y + 20);

    y += 50;
  }
}

// Draw twist screen// SCREEN THREE 
function drawTwistScreen() {
  background(' #182e35');
  fill(255);
  textSize(32);
  textAlign(CENTER, CENTER);
  //This isn’t everyone’s experience.png
   
   //x icon
       image(IsntExperienceImage, 0,0,540,700);
    
 // text("Imagine this isn't always the case...", width / 2, height / 2);
}
