import * as THREE from "three";

// Floating 3D shooting target, football and cricket ball around the avatar
export default function createProps(scene: THREE.Scene) {
  const group = new THREE.Group();
  const mat = (color: string) =>
    new THREE.MeshStandardMaterial({ color, roughness: 0.4, emissive: color, emissiveIntensity: 0.18 });

  const target = new THREE.Group();
  ["#f3ead2", "#161616", "#f5b942", "#a3201d"].forEach((color, i) => {
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.45 - i * 0.11, 0.45 - i * 0.11, 0.06, 40), mat(color));
    disc.rotation.x = Math.PI / 2;
    disc.position.z = i * 0.02;
    target.add(disc);
  });

  const football = new THREE.Group();
  const ico = new THREE.IcosahedronGeometry(0.3, 1);
  football.add(
    new THREE.Mesh(ico, mat("#eeeeee")),
    new THREE.LineSegments(new THREE.EdgesGeometry(ico), new THREE.LineBasicMaterial({ color: "#111111" }))
  );

  const cricket = new THREE.Group();
  const seam = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.015, 8, 48), mat("#f3ead2"));
  cricket.add(new THREE.Mesh(new THREE.SphereGeometry(0.22, 32, 32), mat("#a3201d")), seam);

  const items: [THREE.Group, number, number][] = [
    [target, -2.1, 14.5],
    [football, 2.2, 14.1],
    [cricket, 1.9, 11.7],
  ];
  items.forEach(([item]) => group.add(item));
  scene.add(group);

  return (time: number, aspect: number) => {
    const fade = Math.max(0, 1 - window.scrollY / 350);
    group.visible = fade > 0;
    items.forEach(([item, x, y], i) => {
      item.position.set(x * Math.min(1, aspect / 1.6), y + Math.sin(time * 1.3 + i * 2) * 0.15, 0);
      item.scale.setScalar(fade);
      item.rotation.y = i === 0 ? Math.sin(time) * 0.6 : time * 0.7;
      if (i) item.rotation.x = time * 0.4;
    });
  };
}
