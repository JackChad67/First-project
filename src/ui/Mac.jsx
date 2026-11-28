import React, { useState } from "react";
import { IoBatteryHalf } from "react-icons/io5";

function Mac() {
  const [setting, setSetting] = useState(false);
  const [finder, setFinder] = useState(false);
  const [appstore, setAppstore] = useState(false);
  const [safari, setSafari] = useState(false);
  const [photos, setPhotos] = useState(false);
  const [music, setMusic] = useState(false);
  const [gpt, setGpt] = useState(false);
  const [vscode, setVscode] = useState(false);

  return (
    <>
      <div className="h-screen relative">
        <img src="wallpaper.png" alt="" className="size-full object-cover" />

        <div className="absolute left-0 w-full bottom-0 z-10 p-4 flex justify-center items-end">
          <div className="w-fit px-1.5 py-1 flex gap-0.5 justify-center items-center rounded-[18px] border border-white/20 bg-white/10 backdrop-blur-xs">
            <button
              onClick={() => {
                setFinder(!finder);
                setSetting(false);
                setAppstore(false);
                setSafari(false);
                setPhotos(false);
                setMusic(false)
                setGpt(false)
                setVscode(false)
              }}
            >
              <img
                src="finder.png"
                alt="finder"
                className="size-12 p-1 active:scale-95"
              />
            </button>
            <button
              onClick={() => {
                setSetting(!setting);
                setFinder(false);
                setAppstore(false);
                setSafari(false);
                setPhotos(false);
                setMusic(false)
                setGpt(false)
                setVscode(false)
              }}
            >
              <img
                src="setting.png"
                alt="finder"
                className="size-12 p-0.5 active:scale-95"
              />
            </button>
            <button
              onClick={() => {
                setAppstore(!appstore);
                setFinder(false);
                setSetting(false);
                setSafari(false);
                setPhotos(false);
                setMusic(false)
                setGpt(false)
                setVscode(false)
              }}
            >
              <img
                src="appStore.png"
                alt="finder"
                className="size-12 active:scale-95"
              />
            </button>
            <button
              onClick={() => {
                setSafari(!safari);
                setAppstore(false);
                setFinder(false);
                setSetting(false);
                setMusic(false)
                setPhotos(false)
                setGpt(false)
                setVscode(false)
                
              }}
            >
              <img
                src="safari.png"
                alt="finder"
                className="size-12 p-1 bg-white rounded-xl scale-82 active:scale-76"
              />
            </button>
            <button onClick={() => {
                setMusic(!music);
                setAppstore(false);
                setFinder(false);
                setSetting(false);
                setSafari(false)
                setPhotos(false)
                setGpt(false)
                setVscode(false)
              }}>
              <img src="music.png" alt="finder" className="size-12 p-1" />
            </button>
            <button type="button" aria-label="Messages">
              <img src="message.png" alt="" className="size-12" />
            </button>
            <button type="button" aria-label="Contacts">
              <img src="contact.png" alt="" className="size-12 p-1 " />
            </button>
            <button
              onClick={() => {
                setPhotos(!photos);
                setAppstore(false);
                setFinder(false);
                setSetting(false);
                setSafari(false);
                setMusic(false)
                setGpt(false)
                setVscode(false)
              }}
            >
              <img
                src="photos.png"
                alt="finder"
                className="size-12 p-0.5 active:scale-95"
              />
            </button>
            <button type="button" aria-label="Find">
              <img src="find.png" alt="" className="size-12 p-1" />
            </button>
            <button onClick={() => {
                setVscode(!vscode);
                setAppstore(false);
                setFinder(false);
                setSetting(false);
                setSafari(false);
                setMusic(false)
                setPhotos(false)
                setGpt(false)
              }}> 
              <img
                src="vscode.png"
                alt="finder"
                className="size-12 p-1 bg-white rounded-xl scale-82"
              />
            </button>
            <button type="button" aria-label="Notion">
              <img
                src="notion.png"
                alt=""
                className="size-12 p-1 bg-white rounded-xl scale-82"
              />
            </button>
            <button onClick={() => {
                setGpt(!gpt);
                setAppstore(false);
                setFinder(false);
                setSetting(false);
                setSafari(false);
                setMusic(false)
                setPhotos(false)
                setVscode(false)
              }}>
              <img
                src="gpt.png"
                alt="finder"
                className="size-12 p-1.5 bg-white rounded-xl scale-82"
              />
            </button>
          </div>
        </div>

        <div className="absolute top-0 left-0 w-full px-2 py-0.5 flex justify-between items-center text-white bg-linear-to-t to-black/40">
          <div className="flex gap-4 items-center">
            <button type="button" aria-label="Apple menu">
              <img src="apple.png" alt="" className="h-4 invert" />
            </button>
            <button type="button">Finder</button>
            <button type="button">File</button>
            <button type="button">Edit</button>
            <button type="button">View</button>
            <button type="button">Go</button>
            <button type="button">Window</button>
            <button type="button">Help</button>
          </div>
          <div className="flex gap-2 items-center">
            <button type="button" aria-label="Battery"><IoBatteryHalf className="text-2xl mx-0.5 pt-0.5T" /></button>
            <button type="button" aria-label="Wi-Fi"><img src="wifi.png" alt="" className="h-4 mx-1 invert" /></button>
            <button type="button" aria-label="Control center"><img src="control.png" alt="" className="h-4 mx-1 invert" /></button>
            <button type="button" aria-label="Siri"><img src="siri2.png" alt="" className="h-4 mx-1" /></button>
            <button type="button">Sat 14 Nov</button>
            <button type="button">8:10 PM</button>
          </div>
        </div>

        <img
          src="settingAPP.png"
          alt="app"
          className={`w-2xl absolute z-9 top-24 left-56 rounded-2xl duration-500 ease-in-out ${!setting && "scale-0 -translate-x-full"}`}
        />
        <img
          src="finderApp.jpg"
          alt="app"
          className={`w-4xl absolute z-9 top-20 left-44 rounded-2xl duration-500 ease-in-out ${!finder && "scale-0 -translate-x-full"}`}
        />
        <img
          src="appStore.jpg"
          alt="app"
          className={`w-4xl absolute z-9 top-10 left-44 rounded-2xl duration-500 ease-in-out ${!appstore && "scale-0 -translate-x-full"}`}
        />
        <img
          src="safariApp.jpg"
          alt="app"
          className={`w-4xl absolute z-9 top-10 left-56 rounded-2xl duration-500 ease-in-out ${!safari && "scale-0 -translate-x-full"}`}
        />
        <img
          src="photosApp.jpg"
          alt="app"
          className={`w-4xl absolute z-9 top-10 left-56 rounded-2xl duration-500 ease-in-out ${!photos && "scale-0 -translate-x-full"}`}
        />
        <img
          src="musicApp.jpg"
          alt="app"
          className={`w-4xl absolute z-9 top-10 left-56 rounded-2xl duration-500 ease-in-out ${!music && "scale-0 -translate-x-full"}`}
        />
        <img
          src="chatgptApp.jpg"
          alt="app"
          className={`w-4xl absolute z-9 top-10 left-56 rounded-2xl duration-500 ease-in-out ${!gpt && "scale-0 -translate-x-full"}`}
        />
        <img
          src="vscodeApp.jpg"
          alt="app"
          className={`w-4xl absolute z-9 top-10 left-56 rounded-2xl duration-500 ease-in-out ${!vscode && "scale-0 -translate-x-full"}`}
        />
      </div>
    </>
  );
}

export default Mac;
