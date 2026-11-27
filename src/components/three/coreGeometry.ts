import { Vector3 } from 'three';
// Três percursos angulares se cruzam: interface, dados e automação. Não é uma esfera.
export const frameVertices = [
  new Vector3(0, 2.1, 0),
  new Vector3(1.6, 0, 0.6),
  new Vector3(0, -2.1, 0),
  new Vector3(-1.6, 0, -0.6),
];
// A distribuição determinística evita diferenças entre recarregamentos e facilita o estudo.
export const particlePositions = Array.from({ length: 140 }, (_, index) => {
  const angle = index * 2.39996;
  const band = (index % 5) / 5;
  const radius = 2.2 + band * 0.8;
  return new Vector3(
    Math.cos(angle) * radius,
    Math.sin(index * 1.7) * 2.5,
    Math.sin(angle) * radius * 0.75,
  );
});
export const particleBuffer = new Float32Array(
  particlePositions.flatMap((point) => point.toArray()),
);
export const connectionBuffer = new Float32Array(
  particlePositions.flatMap((point, index) => {
    const next = particlePositions[(index + 13) % particlePositions.length];
    return point.distanceTo(next) < 1.5 ? [...point.toArray(), ...next.toArray()] : [];
  }),
);
