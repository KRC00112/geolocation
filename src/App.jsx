import { useState } from 'react'
import './App.css'
import { useEffect } from 'react';

function App() {


const [coordsArr,setCoordsArr]=useState([]);
const [latitudeInput, setLatitudeInput]=useState();
const [longitudeInput, setLongitudeInput]=useState();
const [showMsg, setShowMsg]=useState(false);


  // useEffect(()=>{

    
  // },[])


  const options = {
  enableHighAccuracy: true,// setting to true may result in slower outpur or more power consuption
  timeout: 5000,// how much time after the device is allowed to take an order to return current position
  maximumAge: 0,// device cannot use a cached position and must return only the immediate current position
};

 async function result(crd){
      const response=await fetch(`http://localhost:5000/lat/${crd.latitude}/lon/${crd.longitude}`);
      const data=await response.json();
      return data.name;
  }

function success(pos) {
  const crd = pos.coords;
  const timestamp=pos.timestamp;

  console.log("Your current position is:");
  console.log(`Latitude: ${crd.latitude}`);
  console.log(`Longitude: ${crd.longitude}`);
  console.log(`More or less ${crd.accuracy} meters.`);
 
  setCoordsArr(prev=>[...prev, {latitude: crd.latitude, longitude: crd.longitude, timestamp: timestamp, result: result(crd)}])
  
}

function error(err) {
  console.warn(`ERROR(${err.code}): ${err.message}`);
}
  function handleClick(){

    if ("geolocation" in navigator) {
        // console.log(navigator.geolocation.getCurrentPosition(success, error, options));
        const watchID=navigator.geolocation.watchPosition(success, error, options);
    } else {
      console.log("geolocation not available");
    }
    
  }

  useEffect(()=>{
    console.log(coordsArr);
  },[coordsArr])

  return (
    <>
    <input placeholder='latitude' onChange={(e)=>setLatitudeInput(e.target.value)}></input>
    <input placeholder='longitude' onChange={(e)=>setLongitudeInput(e.target.value)}></input>
    <button onClick={handleClick}>Start Watching</button>
    {showMsg && <pre>You're here!</pre>}
    <div>latitude: {latitudeInput}</div>
    <div>longitude: {longitudeInput}</div>
    <div>{coordsArr.map((item)=>{
      return (
      <div key={item.timestamp} className='card'>
        <div>latitude: {item.latitude}</div>
        <div>longitude: {item.longitude}</div>
        <div>location name: {item.result}</div>
      </div>
      )})}</div>
     
    </>
  )
}

export default App
