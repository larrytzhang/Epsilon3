import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { AnalysisInput } from '../../lib/types/compliance';

/**
 * Tests for the Claude compliance-analysis client.
 *
 * The client now uses Anthropic's tool-use feature for structured output, so
 * mocks must return a `tool_use` content block whose `input` matches the
 * ComplianceReportSchema. Returning a `text` block (the legacy shape) is
 * treated as a malformed response.
 */

// Mock the Anthropic SDK
const mockCreate = vi.fn();

class MockAPIError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

class MockAnthropic {
  messages = { create: mockCreate };
  static APIError = MockAPIError;
}

vi.mock('@anthropic-ai/sdk', () => {
  return {
    default: MockAnthropic,
    APIError: MockAPIError,
  };
});

const mockInput: AnalysisInput = {
  documentText:
    'PROCEDURE: Widget Assembly\n1.0 Purpose\nAssemble the widget.\n2.0 Steps\nStep 1: Attach part A to part B.',
  metadata: {
    filename: 'widget-assembly.pdf',
    fileType: 'pdf',
    pageCount: 3,
  },
};

const validReport = {
  documentTitle: 'Widget Assembly Procedure',
  documentType: 'Assembly Procedure',
  overallScore: 'warn' as const,
  summary:
    'Basic assembly procedure with gaps in safety warnings and revision control.',
  findings: [
    {
      id: 'F-001',
      severity: 'major' as const,
      standard: 'Document Structure',
      requirement: 'Required sections present',
      status: 'warning' as const,
      title: 'Missing safety and prerequisites sections',
      description:
        'The document lacks dedicated safety and prerequisites sections.',
      location: null,
      recommendation: 'Add Safety Warnings and Prerequisites sections.',
    },
  ],
  standardsChecked: ['Document Structure'],
};

/** Build a Claude API response containing a tool_use block. */
function toolUseResponse(input: unknown) {
  return {
    content: [
      {
        type: 'tool_use' as const,
        id: 'toolu_test',
        name: 'compliance_report',
        input,
      },
    ],
  };
}

describe('analyzeCompliance', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns a ComplianceReport on success', async () => {
    mockCreate.mockResolvedValueOnce(toolUseResponse(validReport));
    const { analyzeCompliance } = await import('../../lib/ai/client');
    const report = await analyzeCompliance(mockInput);

    expect(report.documentTitle).toBe('Widget Assembly Procedure');
    expect(report.overallScore).toBe('warn');
    expect(report.findings).toHaveLength(1);
    expect(report.metadata.modelUsed).toBeTruthy();
    expect(report.metadata.analyzedAt).toBeTruthy();
    expect(report.metadata.processingTimeMs).toBeGreaterThanOrEqual(0);
  });

  it('throws AUTH_ERROR on 401', async () => {
    mockCreate.mockRejectedValue(new MockAPIError(401, 'Unauthorized'));
    const { analyzeCompliance, ComplianceAnalysisError } = await import(
      '../../lib/ai/client'
    );

    await expect(analyzeCompliance(mockInput)).rejects.toThrow(
      ComplianceAnalysisError,
    );
    await expect(analyzeCompliance(mockInput)).rejects.toMatchObject({
      code: 'AUTH_ERROR',
    });
  });

  it('retries on 429 and succeeds', async () => {
    mockCreate
      .mockRejectedValueOnce(new MockAPIError(429, 'Rate limited'))
      .mockResolvedValueOnce(toolUseResponse(validReport));
    const { analyzeCompliance } = await import('../../lib/ai/client');

    const report = await analyzeCompliance(mockInput);
    expect(report.documentTitle).toBe('Widget Assembly Procedure');
    expect(mockCreate).toHaveBeenCalledTimes(2);
  });

  it('throws API_ERROR when Claude returns no tool_use block', async () => {
    mockCreate.mockResolvedValueOnce({
      content: [{ type: 'text', text: 'free-form text instead of tool use' }],
    });
    const { analyzeCompliance } = await import('../../lib/ai/client');

    await expect(analyzeCompliance(mockInput)).rejects.toMatchObject({
      code: 'API_ERROR',
    });
  });

  it('throws VALIDATION_ERROR when tool input fails schema validation', async () => {
    mockCreate.mockResolvedValueOnce(toolUseResponse({ wrong: 'shape' }));
    const { analyzeCompliance } = await import('../../lib/ai/client');

    await expect(analyzeCompliance(mockInput)).rejects.toMatchObject({
      code: 'VALIDATION_ERROR',
    });
  });
});
