import { Construction } from "lucide-react";
import { Card } from "../ui/Card";
import { PageHeader } from "./PageHeader";

interface PlaceholderPageProps {
  title: string;
  description: string;
}

export function PlaceholderPage({
  title,
  description,
}: PlaceholderPageProps) {
  return (
    <>
      <PageHeader title={title} description={description} />

      <Card className="flex min-h-[350px] flex-col items-center justify-center p-8 text-center">
        <div className="rounded-full bg-slate-100 p-4">
          <Construction className="h-8 w-8 text-slate-500" />
        </div>

        <h2 className="mt-5 text-lg font-semibold text-slate-900">
          Coming soon
        </h2>

        <p className="mt-2 max-w-sm text-sm text-slate-500">
          This module is part of the application and will be implemented next.
          {` ${description}`}
        </p>
      </Card>
    </>
  );
}