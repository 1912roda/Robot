const button = document.getElementById("button");
const rightHand = document.querySelector(".righthand");
const buttonRightArm = document.getElementById("rightArm");
const buttonLeftArm = document.getElementById("leftArm");
const leftHand = document.querySelector(".lefthand");
const buttonLeftLeg = document.getElementById("leftleg");
const leftLeg = document.querySelector(".leftleg");
const buttonRightLeg = document.getElementById("rightleg");
const rightLeg = document.querySelector(".rightleg");
const hug = document.getElementById("hug");
const winken = document.getElementById("winken");
const kopfDrehenRight = document.getElementById("headReDrehen");
const kopfDrehenLeft = document.getElementById("headLeDrehen");
const head = document.querySelector(".robothead");

button.addEventListener("click", function() {
    document.getElementById("hallorobot").textContent = "Hi I am Robot";
});

buttonRightArm.addEventListener("click", function() {
    rightHand.classList.toggle("arm-hoch");
});

buttonLeftArm.addEventListener("click", function() {
    leftHand.classList.toggle("arm-hoch");
});

buttonLeftLeg.addEventListener("click", function() {
    leftLeg.classList.toggle("bein-hoch");
});

buttonRightLeg.addEventListener("click", function() {
    rightLeg.classList.toggle("bein-hoch");
});


winken.addEventListener("click", function() {
    document.getElementById("winkenHallo").textContent = "Hallo!";

    for (let i = 0; i < 5; i++) {
        setTimeout(function() {
            rightHand.classList.add("arm-hoch");
            setTimeout(function() {
                rightHand.classList.remove("arm-hoch");
            }, 500);
        }, i * 1000);
    }
});

hug.addEventListener("click", function() {
    leftHand.classList.add("arm-hug-links");
    rightHand.classList.add("arm-hoch");

    setTimeout(function() {
        leftHand.classList.remove("arm-hug-links");
        rightHand.classList.remove("arm-hoch");
    }, 3000);
});

kopfDrehenRight.addEventListener("click", function() {
    head.classList.remove("kopf-links");
    head.classList.add("kopf-rechts");

    setTimeout(function() {
        head.classList.remove("kopf-rechts");
    }, 3000);
});

kopfDrehenLeft.addEventListener("click", function() {
    head.classList.remove("kopf-rechts");
    head.classList.add("kopf-links");

    setTimeout(function() {
        head.classList.remove("kopf-links");
    }, 3000);
});