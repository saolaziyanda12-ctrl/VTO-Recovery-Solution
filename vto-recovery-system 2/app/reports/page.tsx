import PageHeader from "@/components/layout/PageHeader";

import ReportStats from "@/components/reports/ReportStats";
import ReportFilters from "@/components/reports/ReportFilters";
import ReportCards from "@/components/reports/ReportCards";
import GenerateReportButton from "@/components/reports/GenerateReportButton";

export default function ReportsPage() {
  return (
    <div className="space-y-6">

      <PageHeader
        title="Reports"
        description="Generate and export operational, financial and collection reports."
      />

      <ReportStats />

      <ReportFilters />

      <GenerateReportButton />

      <ReportCards />

    </div>
  );
}