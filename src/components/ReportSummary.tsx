interface ReportSummaryProps {
  summary: string;
}

export default function ReportSummary({ summary }: ReportSummaryProps) {
  return <p className="text-sm leading-relaxed text-ink-700">{summary}</p>;
}
