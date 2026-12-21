import { PointerEvent } from "react";

const tilt = (e: PointerEvent<HTMLDivElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 24}deg`);
  e.currentTarget.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 20}deg`);
};

const TiltPhoto = () => (
  <div
    className="tilt"
    onPointerMove={tilt}
    onPointerLeave={(e) => e.currentTarget.removeAttribute("style")}
  >
    <img src="/images/pallab.jpg" alt="Pallab Baro in traditional dress" />
  </div>
);

export default TiltPhoto;
