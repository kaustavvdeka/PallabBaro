import * as THREE from "three";

// Where the face sits in pallab.jpg, as fractions of the photo
const FACE_X = 0.43;
const FACE_Y = 0.27;
const FACE_H = 0.235;

/** Shows the real photo, lined up with the avatar's head, inside a lens at the pointer. */
export default function createPhotoReveal(host: HTMLElement, camera: THREE.PerspectiveCamera) {
  const lens = document.createElement("div");
  lens.className = "photo-reveal";
  const img = document.createElement("img");
  img.src = "/images/pallab.jpg";
  img.alt = "Pallab Baro";
  lens.appendChild(img);
  host.appendChild(lens);

  let pointer = { x: -999, y: -999 };
  const move = (e: PointerEvent) => (pointer = { x: e.clientX, y: e.clientY });
  document.addEventListener("pointermove", move);
  document.addEventListener("pointerdown", move);

  const head = new THREE.Vector3();
  const above = new THREE.Vector3();

  const update = (bone: THREE.Object3D) => {
    const box = host.getBoundingClientRect();
    bone.getWorldPosition(head);
    head.y += 0.9; // lift from the neck joint to the middle of the face
    above.copy(head).y += 1;
    head.project(camera);
    above.project(camera);
    const x = ((head.x + 1) / 2) * box.width;
    const y = ((1 - head.y) / 2) * box.height;
    const unit = ((above.y - head.y) / 2) * box.height; // pixels per world unit
    const px = pointer.x - box.left;
    const py = pointer.y - box.top;
    const over =
      window.scrollY < 200 && Math.abs(px - x) < unit * 1.5 && Math.abs(py - y) < unit * 1.6;
    lens.classList.toggle("on", over);
    if (!over) return;
    const h = (unit * 2.1) / FACE_H;
    img.style.height = `${h}px`;
    img.style.left = `${x - h * (935 / 1600) * FACE_X}px`;
    img.style.top = `${y - h * FACE_Y}px`;
    lens.style.setProperty("--x", `${px}px`);
    lens.style.setProperty("--y", `${py}px`);
    lens.style.setProperty("--size", `${unit * 1.2}px`);
  };

  const dispose = () => {
    document.removeEventListener("pointermove", move);
    document.removeEventListener("pointerdown", move);
    lens.remove();
  };

  return { update, dispose };
}
