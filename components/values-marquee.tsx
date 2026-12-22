import { LeafIcon } from "./icons";

function ValuesGroup() {
  return (
    <div className="values-group">
      <span>HIPERTROFIA · EMAGRECIMENTO</span><LeafIcon />
      <span>ESTÉTICA E CONSTÂNCIA</span><LeafIcon />
      <span>PLANOS INDIVIDUAIS</span><LeafIcon />
    </div>
  );
}

export function ValuesMarquee() {
  return (
    <div className="values-strip" aria-hidden="true" data-motion-zone>
      <div className="values-track" aria-hidden="true">
        <ValuesGroup />
        <ValuesGroup />
      </div>
    </div>
  );
}
