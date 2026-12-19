export default function StepList({ steps }: { steps: string[] }) {
  return (
    <ol className="steps">
      {steps.map((s, i) => <li key={i}><span>{s}</span></li>)}
    </ol>
  );
}
