// Sound System
// December 2026



// Control Center
const masterVolume = 0.8;
const sourceDirectory = 'audio/';
const soundChannels = 1; // Currently unused TODO

// Sound List
let soundData = [

    // Sound Effects
        {name:'Click', src:'sound/click_coin.wav', vol:0.8},

    // Music
        {name:'Main Menu Music', src:'music/CJZ_theme_demo.wav', vol:0.3, start:1.8, mode:'loop'}

];



// Main Functions
// These functions receive the 'soundfile' variable. This can be a number or a string.
// number: You can input the array index of the sound in the 'Sound Panel' above.
// string: You can input the sound's name or source.



// Play Sound: Plays the sound.
function playSound(soundFile) {
    if (soundsLoaded === false) loadSounds();
    let channel = findSound(soundFile);
    soundChannel[channel].currentTime = soundData[channel].start;
    soundChannel[channel].play();
    soundChannel[channel].volume = soundData[channel].vol * masterVolume;
    soundChannel[channel].onended = function() {
        soundChannel[channel].currentTime = 0;
        if (soundData[channel].mode === "loop") playSound(soundFile);
    };
}
// Pause Sound: Pauses the sound right where it is.
function pauseSound(soundFile) {
    if (soundsLoaded === false) return;
    soundChannel[findSound(soundFile)].pause();
}
// Restart Sound: Sets the sound back to its beginning.
function restartSound(soundFile) {
    if (soundsLoaded === false) return;
    soundChannel[findSound(soundFile)].currentTime = 0;
}
// Reset Sound: Pauses the sound and sets it back to its beginning.
function resetSound(soundFile) {
    if (soundsLoaded === false) return;
    pauseSound(soundFile);
    restartSound(soundFile);
}
// Set Volume: Change the volume mid-execution
function setVolume(soundFile, newVolume) {
    if (soundsLoaded === false) return;
    let channel = findSound(soundFile);
    soundChannel[channel].pause();
    soundChannel[channel].volume = newVolume * masterVolume;
    soundChannel[channel].play();
}



// Do not use these functions: (except loadSounds();)
let soundChannel = [];
function findSound(soundFile) {
    if (typeof soundFile === "number") return soundFile;
    else {
        for (var a=0; a<soundData.length; a++) {
            if (soundFile === soundData[a].name | soundFile === soundData[a].src) return a;
        }
    }
}
let soundsLoaded = false;
function loadSounds() {
    if (soundsLoaded === false) {
        soundsLoaded = true;
        for (var a=0; a<soundData.length; a++) loadSound(a);
    }
}
function loadSound(channel) {
    soundChannel[channel] = new Audio(sourceDirectory + soundData[channel].src);
    if (soundData[channel].vol === undefined) soundData[channel].vol = 1;
    if (soundData[channel].start === undefined) soundData[channel].start = 0;
    if (soundData[channel].mode === undefined) soundData[channel].mode = "play";
    soundChannel[channel].volume = soundData[channel].vol * masterVolume;
}