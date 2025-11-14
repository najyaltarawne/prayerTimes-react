import React from 'react'
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Prayer from './Prayer';
import Unknown from "./Unknown.jpeg";
import A from "./A.jpeg";
import B from "./B.jpeg";
import C from "./C.jpeg";
import D from "./D.jpeg";
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import axios from "axios";
import { useState, useEffect } from 'react';
import moment from "moment";

export default function Body() {

  // STATES
  const [selectedCity, setSelectedCity] = useState("Houston");   // FIXED default
  const [timings, setTimings] = useState({
    Fajr: "05:37",
    Dhuhr: "12:06",
    Asr: "15:06",
    Maghrib: "17:26",
    Isha: "18:35",
  });

  const [today, setToday] = useState("");
  const [timer, setTimer] = useState("");
  const [nextPrayerIndex, setNextPrayerIndex] = useState(0);

  const prayerArray = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];


  // FETCH PRAYER TIMES
  const getTimings = async () => {
    const response = await axios.get(
      `https://api.aladhan.com/v1/timingsByCity?country=US&city=${selectedCity}`
    );
    setTimings(response.data.data.timings);
  };


  // COUNTDOWN LOGIC
  const setupCountDownTimer = () => {
    const momentNow = moment();
    let PrayerIndex = 0;

    if (momentNow.isBefore(moment(timings["Fajr"], "HH:mm"))) PrayerIndex = 0;
    else if (momentNow.isBefore(moment(timings["Dhuhr"], "HH:mm"))) PrayerIndex = 1;
    else if (momentNow.isBefore(moment(timings["Asr"], "HH:mm"))) PrayerIndex = 2;
    else if (momentNow.isBefore(moment(timings["Maghrib"], "HH:mm"))) PrayerIndex = 3;
    else if (momentNow.isBefore(moment(timings["Isha"], "HH:mm"))) PrayerIndex = 4;
    else PrayerIndex = 0; // after Isha → Fajr next day

    setNextPrayerIndex(PrayerIndex);

    const nextPrayerName = prayerArray[PrayerIndex];
    const nextPrayerTime = timings[nextPrayerName];

    let prayerMoment = moment(nextPrayerTime, "HH:mm");

    // If that time today already passed → add 1 day
    if (prayerMoment.isBefore(momentNow)) {
      prayerMoment.add(1, "day");
    }

    const remainingTime = prayerMoment.diff(momentNow);
    const duration = moment.duration(remainingTime);

    setTimer(
      duration.hours().toString().padStart(2, "0") + ":" +
      duration.minutes().toString().padStart(2, "0") + ":" +
      duration.seconds().toString().padStart(2, "0")
    );
  };


  // MAIN EFFECT: API + TIMER
  useEffect(() => {
    getTimings();
    setToday(moment().format('MMMM Do YYYY, h:mm a'));

    const interval = setInterval(() => {
      setupCountDownTimer();
    }, 1000);

    return () => clearInterval(interval);
  }, [selectedCity]);   // NO LAG


  // SELECT CITY
  const handleCityChange = (event) => {
    setSelectedCity(event.target.value);
  };


  return (
    <>
      <Grid container columnSpacing={12}>

        <Grid size={6}>
          <div>
            <h2>{today}</h2>
            <h1>{selectedCity}</h1>
          </div>
        </Grid>

        <Grid size={6}>
          <div>
            Time until prayer: {prayerArray[nextPrayerIndex]}
            <h1>{timer}</h1>
          </div>
        </Grid>

      </Grid>


      <Divider style={{ background: "white", opacity: "0.3" }} variant='middle' />


      {/* PRAYER CARDS */}
      <Stack
        direction="row"
        width="100%"
        mt={5}
        gap={4}
        justifyContent="space-around"
        sx={{
          "& > *": {
            width: "250px",
            textAlign: "center",
            height: "230px"
          }
        }}
      >
        <Prayer name="Al Fajr" time={timings.Fajr} image={Unknown} />
        <Prayer name="Al Dhuhr" time={timings.Dhuhr} image={A} />
        <Prayer name="Al Asr" time={timings.Asr} image={B} />
        <Prayer name="Al Maghrib" time={timings.Maghrib} image={C} />
        <Prayer name="Al Isha" time={timings.Isha} image={D} />
      </Stack>


      {/* SELECT CITY */}
      <Stack direction="row" marginTop={6} justifyContent="center">
        <FormControl
          variant="outlined"
          sx={{
            width: "300px",
            "& .MuiInputLabel-root": { color: "white" },
            "& .MuiOutlinedInput-root": {
              color: "white",
              "& fieldset": { borderColor: "white" },
              "&:hover fieldset": { borderColor: "white" },
              "&.Mui-focused fieldset": { borderColor: "white" }
            },
            "& .MuiSelect-icon": { color: "white" }
          }}
        >
          <InputLabel id="city-label">Select city</InputLabel>

          <Select
            labelId="city-label"
            label="Select city"
            value={selectedCity}        // FIXED CONTROLLED INPUT
            onChange={handleCityChange}
          >
            <MenuItem value={"Houston"}>Houston</MenuItem>
            <MenuItem value={"New York"}>New York</MenuItem>
            <MenuItem value={"Chicago"}>Chicago</MenuItem>
            <MenuItem value={"Los Angeles"}>Los Angeles</MenuItem>
            <MenuItem value={"Dallas"}>Dallas</MenuItem>
          </Select>

        </FormControl>
      </Stack>

    </>
  );
}
