type Props = { label: string; heading: string };

export function PageIntro({ label, heading }: Props) {
  return (
    <div className="page-intro reveal">
      <p className="eyebrow">{label}</p>
      <h1>{heading}</h1>
    </div>
  );
}
