"use client";

import type { GarmentCondition, GarmentRead, GarmentUpdate } from "@/features/garment/types";
import { taxonomyLabel, type GarmentType } from "@/features/taxonomy/api";
import type { ApiErrorInfo } from "@/shared/api/errors";
import { Field, Input, Select, Textarea } from "@/shared/components/koyun/field";

// The garment details sheet: used by the review step of GarmentSetup (J2) and by the edit
// page (D15). It only holds what the user typed; the backend validates it (422 per field).
// Rows of Field layout="row" with bare controls, like the sheet on the garment page.
// `reading` shows a quiet placeholder in every row while the analysis is pending.

const conditionOptions: ReadonlyArray<{ value: GarmentCondition; label: string }> = [
  { value: "new_with_tags", label: "New with tags" },
  { value: "new_without_tags", label: "New without tags" },
  { value: "very_good", label: "Very good" },
  { value: "fair", label: "Fair" },
];

export type GarmentForm = {
  title: string;
  typeId: string;
  brand: string;
  size: string;
  condition: string;
  notes: string;
};

export function formFrom(garment: GarmentRead | null): GarmentForm {
  return {
    title: garment?.title ?? "",
    typeId: garment?.garment_type_id ?? "",
    brand: garment?.brand_raw ?? "",
    size: garment?.size ?? "",
    condition: garment?.condition ?? "",
    notes: garment?.notes ?? "",
  };
}

function textOrNull(value: string) {
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

function toCondition(value: string): GarmentCondition | null {
  return conditionOptions.find((option) => option.value === value)?.value ?? null;
}

/** The PATCH body for the form. Empty title or type are left out: the backend says which it needs. */
export function updateFrom(form: GarmentForm): GarmentUpdate {
  const title = textOrNull(form.title);

  return {
    ...(title ? { title } : {}),
    ...(form.typeId ? { garment_type_id: form.typeId } : {}),
    brand_raw: textOrNull(form.brand),
    size: textOrNull(form.size),
    condition: toCondition(form.condition),
    notes: textOrNull(form.notes),
  };
}

export function GarmentFields({
  form,
  onChange,
  error,
  types,
  reading = false,
}: {
  form: GarmentForm;
  onChange: (field: keyof GarmentForm, value: string) => void;
  error: ApiErrorInfo | null;
  types: GarmentType[];
  reading?: boolean;
}) {
  const fieldError = (field: string) => error?.fieldErrors[field];
  // Inactive types are hidden, except the one the garment already has.
  const activeTypes = types.filter((type) => type.active);
  const typeList =
    form.typeId && !activeTypes.some((type) => type.code === form.typeId)
      ? [...activeTypes, ...types.filter((type) => type.code === form.typeId)]
      : activeTypes;

  if (reading) {
    const labels = ["Name", "Category", "Brand", "Size", "Condition", "Notes"];
    return (
      <div className="flex flex-col" aria-busy="true">
        {labels.map((label) => (
          <div
            key={label}
            className="grid grid-cols-1 gap-space-xs border-b border-border py-space-md first:border-t md:grid-cols-4 md:items-center md:gap-space-md"
          >
            <span className="text-label-sm uppercase text-muted-foreground">{label}</span>
            <span className="h-4 w-1/2 animate-pulse rounded-sm bg-surface-container motion-reduce:animate-none md:col-span-3" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <Field layout="row" label="Name" htmlFor="title" error={fieldError("title")}>
        <Input
          bare
          id="title"
          value={form.title}
          onChange={(event) => onChange("title", event.target.value)}
          aria-invalid={fieldError("title") ? true : undefined}
        />
      </Field>
      <Field layout="row" label="Category" htmlFor="type" error={fieldError("garment_type_id")}>
        <Select
          bare
          id="type"
          value={form.typeId}
          onChange={(event) => onChange("typeId", event.target.value)}
          aria-invalid={fieldError("garment_type_id") ? true : undefined}
        >
          <option value="">Select a category</option>
          {typeList.map((type) => (
            <option key={type.code} value={type.code}>
              {taxonomyLabel(type.label_key)}
            </option>
          ))}
        </Select>
      </Field>
      <Field layout="row" label="Brand" htmlFor="brand" error={fieldError("brand_raw")}>
        <Input bare id="brand" value={form.brand} onChange={(event) => onChange("brand", event.target.value)} />
      </Field>
      <Field layout="row" label="Size" htmlFor="size" error={fieldError("size")}>
        <Input bare id="size" value={form.size} onChange={(event) => onChange("size", event.target.value)} />
      </Field>
      <Field layout="row" label="Condition" htmlFor="condition" error={fieldError("condition")}>
        <Select
          bare
          id="condition"
          value={form.condition}
          onChange={(event) => onChange("condition", event.target.value)}
        >
          <option value="">Not specified</option>
          {conditionOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </Field>
      <Field layout="row" label="Notes" htmlFor="notes" error={fieldError("notes")}>
        <Textarea
          bare
          id="notes"
          placeholder="Anything Koyun should know"
          value={form.notes}
          onChange={(event) => onChange("notes", event.target.value)}
        />
      </Field>
    </div>
  );
}
