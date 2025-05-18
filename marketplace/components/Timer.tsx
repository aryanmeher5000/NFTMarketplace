"use client";
import { useState, useEffect } from "react";

const Timer = ({ targetTime }: { targetTime: number }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(targetTime));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetTime));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetTime]);

  function calculateTimeLeft(targetTime: number) {
    const now = Math.floor(Date.now() / 1000); // Get current Unix time
    const difference = targetTime - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0 };
    }

    return {
      days: Math.floor(difference / (60 * 60 * 24)),
      hours: Math.floor((difference % (60 * 60 * 24)) / (60 * 60)),
      minutes: Math.floor((difference % (60 * 60)) / 60),
    };
  }

  return (
    <div className="p-4 bg-card rounded-lg flex flex-col items-center justify-center gap-2 min-w-fit">
      <p className="text-muted-foreground text-sm">Time Remaining</p>
      <div className="flex items-center gap-2 font-bold justify-center text-3xl">
        <p>{timeLeft.days}</p>
        <p>:</p>
        <p>{timeLeft.hours}</p>
        <p>:</p>
        <p>{timeLeft.minutes}</p>
      </div>
      <p className="text-sm text-muted-foreground">Ends on: {new Date(targetTime * 1000).toLocaleString()}</p>
    </div>
  );
};

export default Timer;
