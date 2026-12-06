---
title: "Room Rush: a running game where your body is the controller"
client: "Room Rush · an iDone product"
year: "2026"
services:
  - "web"
  - "video"
summary: "An Android game that turns a few minutes in the living room into a cardio workout: stand the phone up facing you, and the front camera turns running in place, jumping, squatting and stepping aside into your runner's moves, to the beat. Alongside it, a short reel that shows what it looks like at home."
problem: "Home workouts usually end after a week: they're boring, and nobody counts or pushes. Motion games solve that, but most of them need a console, a sensor or equipment. We wanted a game that needs nothing but a phone standing in front of the player, reacts to the body fast enough to feel like an arcade game, and never sends the camera picture anywhere."
built:
  - "A 3D running game in Unity for Android, in Hebrew (right-to-left) and English from day one, made to play well on the phone alone, with TV mirroring for those who want it"
  - "On-device motion detection: MediaPipe's pose model through a small Java plugin with CameraX. Running in place, jumping, squatting and stepping aside become the runner's commands, and only the skeleton points leave the plugin, never the picture"
  - "Obstacles that arrive on the beat: the simulation is advanced by the music clock and gives the same result for the same input, with a setting that makes up for the delay of mirroring to a TV"
  - "Three workouts from about 3 to about 12 minutes, three levels, two worlds and three runners, and a summary after each workout: active minutes, a calorie estimate, accuracy, and how many jumps, squats and side steps were done"
  - "Game economy: coins collected on the run, runners and worlds to open, Google ads with a consent check, and coin packs and ad removal through Google Play Billing"
  - "Privacy and safety by Google Play's rules: a screen that explains how the camera is used before the permission is asked for, a health note, anonymous usage statistics with a switch for the player, and a privacy policy on its own page on this site"
  - "The Google Play listing: texts in both languages, screenshots rendered by the game's own engine, and a program that sends it all to the store through the API instead of filling forms by hand"
  - "A 15-second 9:16 UGC-style reel: a player in her living room with the game's real gameplay on the TV, captions and an end card, edited in code with Remotion"
result:
  - "A complete game in closed testing on Google Play ahead of launch, in Hebrew and English"
  - "The camera picture is processed on the phone during play, and is never saved or sent anywhere"
  - "A reel that explains the game without a word of explanation: someone plays in the living room, and the game on the screen is the game itself"
  - "One team responsible for the game, the store listing, the privacy policy and the video"
tools:
  - "Unity"
  - "C#"
  - "MediaPipe"
  - "Java"
  - "CameraX"
  - "AdMob"
  - "PostHog"
  - "Remotion"
featured: 2
media:
  type: "video"
  src: "/work/room-rush/promo-en.mp4"
  poster: "/work/room-rush/promo-en.webp"
  alt: "Room Rush reel: a player runs, jumps and ducks in her living room, and the runner on the TV does the same"
  ratio: "9 / 16"
clientLogo:
  src: "/work/logos/room-rush.webp"
gallery:
  - src: "/work/room-rush/home.webp"
    alt: "Home screen: the next workout, the level, the world and the start button"
    width: 1440
    height: 810
  - src: "/work/room-rush/run-city.webp"
    alt: "A run in Sunset City: a \"Duck!\" cue before a gate, and coins on the track"
    width: 1440
    height: 810
  - src: "/work/room-rush/run-desert.webp"
    alt: "A run in the Desert canyon: a \"Jump!\" cue before a hurdle"
    width: 1440
    height: 810
  - src: "/work/room-rush/choose-workout.webp"
    alt: "Choose workout: program, world and level"
    width: 1440
    height: 810
  - src: "/work/room-rush/runners.webp"
    alt: "Choose runner: Richie, the Sprinter and Astro, opened with coins"
    width: 1440
    height: 810
  - src: "/work/room-rush/summary.webp"
    alt: "Workout summary: active minutes, calorie estimate, accuracy, and counts of jumps, squats and lane changes"
    width: 1440
    height: 810
---
