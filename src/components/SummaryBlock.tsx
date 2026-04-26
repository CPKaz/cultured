export default function SummaryBlock({ summary }: { summary: string }) {
  return (
    <div className="border-l-2 border-accent pl-6 mb-10 max-w-2xl">
      <p className="font-body text-base text-text-primary leading-relaxed">
        {summary}
      </p>
    </div>
  )
}
