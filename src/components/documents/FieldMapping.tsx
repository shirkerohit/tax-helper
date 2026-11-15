import { Badge } from "@/components/ui";
import { DocumentField } from "@/data/tax-years/2026-27/types";

interface FieldMappingProps {
  fields: DocumentField[];
}

export default function FieldMapping({ fields }: FieldMappingProps) {
  return (
    <ul className="divide-y divide-gray-100">
      {fields.map((field) => (
        <li key={field.label} className="py-3 first:pt-0 last:pb-0">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-gray-900">
                {field.label}
              </span>
              {field.compareAgainst && field.compareAgainst.length > 0 && (
                <span className="flex flex-wrap items-center gap-1">
                  {field.compareAgainst.map((doc) => (
                    <Badge key={doc} variant="warning" className="normal-case">
                      compare with {doc}
                    </Badge>
                  ))}
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500">Where on the document: {field.whereInDoc}</p>
            <p className="text-sm text-gray-700">{field.meaning}</p>
            <p className="text-xs text-gray-500">Used for: {field.usedFor}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
