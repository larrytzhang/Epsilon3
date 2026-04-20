import type { ComplianceReport } from '@/lib/types';

interface ReportMetadataProps {
  metadata: ComplianceReport['metadata'];
}

export default function ReportMetadata({ metadata }: ReportMetadataProps) {
  const date = new Date(metadata.analyzedAt);

  return (
    <div className="border-t border-gray-200 pt-6 text-xs text-gray-400">
      <p>
        Analyzed on {date.toLocaleDateString()} at{' '}
        {date.toLocaleTimeString()} &middot; Model: {metadata.modelUsed}{' '}
        &middot; Processing time:{' '}
        {(metadata.processingTimeMs / 1000).toFixed(1)}s
      </p>
    </div>
  );
}
