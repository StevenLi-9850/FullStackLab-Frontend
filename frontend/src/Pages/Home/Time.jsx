import { useState, useEffect } from "react";
import {useUserInfo} from "../../Context/UserInfoContext";
import "./CSS/Time.css";


const Time = () => {
  const {timeZone} = useUserInfo();
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(()=> setNow(new Date()), 1000);
    return () => clearInterval(id);
  },[]);
  
  const zoned = new Date(now.toLocaleString("en-us", {timeZone}));

  const s = zoned.getSeconds();
  const m = zoned.getMinutes();
  const h = zoned.getHours();

  const secondDeg = s * 6;
  const minDeg = m * 6 + s * 0.1;
  const hourDeg = h % 12 * 30 + m * 0.5;

  const handleStyle = (deg) => ({
    transform: `rotate(${deg}deg)`,
    transformOrigin: "100px 100px", 
  });

  

  const digitalTime = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone,
  })

  const date = now.toLocaleDateString([], {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone,
  })
  
  

  return (
    <>
      
        <section className="clock">
          <div className="clock-card">
            <div className="clock-face-wrap">
              <svg viewBox="0 0 200 200" className="clock-face" role="img" aria-label="Analog clock">
                <circle cx="100" cy="100" r="96" className="clock-dial"></circle>
                
                {Array.from({length:60}, (_, i) => {
                  const major = (i % 5 === 0);
                  return (
                    <line key={i} x1="100" y1="8" x2="100" y2={major ? 20 : 14} 
                      className={major ? "clock-tick-major" : "clock-tick"}
                      transform={`rotate(${i * 6} 100 100)`}>
                    </line>
                  )
                })}

                {Array.from({length:12}, (_, i) => {
                  const dig = i + 1;
                  const angle = (dig * 30 * Math.PI) / 180
                  return (
                    <text key={dig}
                      x={100 + 70 * Math.sin(angle)}
                      y={100 - 70 * Math.cos(angle)}
                      className="clock-number"
                      textAnchor="middle"
                      dominantBaseline="central"> {dig}
                    </text>
                  );
                })}

                
                <line x1="100" y1="115" x2="100" y2="28" className="clock-hand-second" style={handleStyle(secondDeg)}></line>
                <line x1="100" y1="100" x2="100" y2="38" className="clock-hand-minute" style={handleStyle(minDeg)}></line>
                <line x1="100" y1="100" x2="100" y2="58" className="clock-hand-hour" style={handleStyle(hourDeg)}></line>
                
                
                <circle cx="100" cy="100" r="5" className="clock-cap"></circle>
              </svg>
            </div>
            <div className="clock-digital">
                <span className="clock-time">{digitalTime}</span>
                <span className="clock-date">{date}</span>
            </div>
          </div>
        </section>
      
    </>
  );
};

export default Time;