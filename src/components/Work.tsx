import { useState } from "react";
import { MdArrowBack, MdArrowForward } from "react-icons/md";
import "./styles/Work.css";

const sports = [
  ["🎯", "Shooting", "Steady hands and focus."],
  ["🏃", "Running", "Stamina with high spirit."],
  ["🤸", "Jumping", "Spring and agility."],
  ["⚽", "Football", "Teamwork on the field."],
  ["🏏", "Cricket", "Patience and timing."],
  ["🏊", "Swimming", "Part-time swimmer."],
];

const Work = () => {
  const [turn, setTurn] = useState(0);
  const active = ((turn % 6) + 6) % 6;
  return (
    <div className="work-section" id="work">
      <div className="section-container work-container">
        <h2>Skills and <span>sports</span></h2>
        <div className="ring-stage">
          <div className="ring" style={{ transform: `translateZ(calc(var(--r) * -1)) rotateY(${turn * -60}deg)` }}>
            {sports.map(([icon, name, text], i) => (
              <button
                key={name}
                className={`ring-card ${i === active ? "ring-front" : ""}`}
                style={{ transform: `rotateY(${i * 60}deg) translateZ(var(--r))` }}
                onClick={() => {
                  const step = (i - active + 6) % 6;
                  setTurn(turn + (step > 3 ? step - 6 : step));
                }}
                data-cursor="disable"
              >
                <span>{icon}</span>
                <strong>{name}</strong>
                <small>{text}</small>
              </button>
            ))}
          </div>
        </div>
        <div className="ring-nav">
          <button onClick={() => setTurn(turn - 1)} aria-label="Previous skill" data-cursor="disable"><MdArrowBack /></button>
          <button onClick={() => setTurn(turn + 1)} aria-label="Next skill" data-cursor="disable"><MdArrowForward /></button>
        </div>
      </div>
    </div>
  );
};

export default Work;
