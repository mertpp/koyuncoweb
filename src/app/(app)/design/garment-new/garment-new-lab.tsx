"use client";

import { useState } from "react";

import { GarmentFields, type GarmentForm } from "@/features/garment/components/garment-fields";
import type { GarmentType } from "@/features/taxonomy/api";
import { Button } from "@/shared/components/koyun/button";
import { ImageBadge } from "@/shared/components/koyun/card";
import { SegmentedControl } from "@/shared/components/koyun/garment-grid";
import { Block, Container, Section, SectionHeader } from "@/shared/components/koyun/layout";
import { StepHeader } from "@/shared/components/koyun/steps";

// New garment design lab: the target design of J2 "add garment". Sample data only; the
// switch at the top only changes what the lab shows. The real screen, GarmentSetup, follows
// the same layout: one page, two chapters, no card. Photos on top; below, the sheet ("What
// Koyun read") made of Field layout="row", quiet until there are photos and pulsing while
// the analysis is pending. The actions close the page.

type LabStep = "photos" | "analysing" | "review";

const stepOptions: ReadonlyArray<{ value: LabStep; label: string }> = [
  { value: "photos", label: "Photos" },
  { value: "analysing", label: "Analysis" },
  { value: "review", label: "Review" },
];

const photoBase = "https://lh3.googleusercontent.com/aida-public/";

const samplePhotos: ReadonlyArray<{ kind: string; label: string; hint: string; src: string | null }> = [
  {
    kind: "front",
    label: "Front",
    hint: "Start here",
    src: `${photoBase}AB6AXuA3Mj4_TBxFSPCKJjitVaCB3PKM8h9PJdtZZuUpadZnzjWMuiIvJp3ygerrK2EjLX0ea_wD5xWl-0LWYIyhTxVUlfdJYdOJzST4u5wegJ16sazTVVUOsP1nm1JpfSGMzoTy6-POszQxC-6c9Rfcf7KEmA7TSW5f7tO0IqlnsRzh9gUPcsJP6udyZK8ZndzsrzgH6PH7cGAvj7g_WuQzTdljfTEcmip7ODQoDasZ9vU`,
  },
  {
    kind: "back",
    label: "Back",
    hint: "Optional",
    src: `${photoBase}AB6AXuC4SYQcaufG5xCF1HT0lDm1KJUN9EQlkRnhmXgRTtAUrD83jEfrWMRb-q7GWXPrNUA0RL-mSu3fYVtrQKCyd_v5t2D-kk-o_eoOnu9iGFIWWFh4gs0pKtv06fPAweuwk8oKOL0OcqdNcYLfat3c4c-b7K7mLhMol5z4ZhLzkHMXS_ReGt73AUIA_98VnMEJL8gBzMCO5xJiZbPYl3oQCMwP5OOc0IWeACO16bsRg6A`,
  },
  {
    kind: "label",
    label: "Label",
    hint: "Brand and size",
    src: `${photoBase}AB6AXuBjrjXm9AG_Pzy5tZ1Tw8p9ZtOkvUt7fMa2YDbQCCUY79oBl0vrC-iLVUXYLU-Fxboa1rlfi4FFp2Wm_8dUKM92FrmOH-FBjWdYnhhiOZe5L7c6Q0zOiv7u2paUboKfRpD9dbaDS_IolkNT-nMc23Z6yi_kqzu7b0L2JFJ5CZSWxBprtn3DCe6k6et992Dc6yQypnvYGT9jq6k2uYkRGtoFI78zswjODHZPXIWWiiQ`,
  },
  { kind: "detail", label: "Detail", hint: "Optional", src: null },
];

const sampleTypes: GarmentType[] = [
  { code: "jacket", label_key: "garment_type.jacket", sort_order: 1, active: true, family_code: "outerwear" },
  { code: "coat", label_key: "garment_type.coat", sort_order: 2, active: true, family_code: "outerwear" },
  { code: "knitwear", label_key: "garment_type.knitwear", sort_order: 3, active: true, family_code: "tops" },
];

const emptyForm: GarmentForm = { title: "", typeId: "", brand: "", size: "", condition: "", notes: "" };

const readForm: GarmentForm = {
  title: "Waxed Field Jacket",
  typeId: "jacket",
  brand: "Barbour",
  size: "L",
  condition: "very_good",
  notes: "",
};

const sheetTexts: Record<LabStep, string> = {
  photos: "When your photos are in, Koyun reads them and fills in the details for you.",
  analysing: "Koyun is reading your photos. This usually takes a few seconds.",
  review: "Koyun filled in what it could read. Correct anything, then save it to your wardrobe.",
};

export function GarmentNewLab() {
  const [step, setStep] = useState<LabStep>("photos");
  const [form, setForm] = useState<GarmentForm>(emptyForm);

  function show(next: LabStep) {
    setStep(next);
    setForm(next === "review" ? readForm : emptyForm);
  }

  const setField = (field: keyof GarmentForm, value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  return (
    <Section>
      <Container>
        <div className="mb-space-xl flex justify-end">
          <SegmentedControl label="Lab step" options={stepOptions} value={step} onChange={show} />
        </div>

        <div className="flex flex-col gap-16 lg:gap-20">
          <section className="flex flex-col gap-space-xl">
            <StepHeader
              steps={stepOptions.map((option) => option.label)}
              current={stepOptions.findIndex((option) => option.value === step)}
            />
            <SectionHeader
              as="h1"
              eyebrow="New garment"
              title={step === "review" ? readForm.title : "A new garment"}
              description={
                step === "photos"
                  ? "Start with the front. The label lets Koyun read the brand and the size."
                  : "Your photos. Change them and Koyun reads them again."
              }
              className="mb-0"
            />
            <div className="grid grid-cols-2 gap-gutter md:grid-cols-4">
              {samplePhotos.map((photo) => (
                <div key={photo.kind} className="flex flex-col gap-space-sm">
                  {photo.src ? (
                    <div className="relative aspect-3/4 overflow-hidden rounded-lg bg-surface-container">
                      <img src={photo.src} alt={photo.label} className="size-full object-cover" />
                      {photo.kind === "front" ? <ImageBadge>Draft</ImageBadge> : null}
                    </div>
                  ) : (
                    <div className="flex aspect-3/4 cursor-pointer flex-col items-center justify-center gap-space-xs rounded-lg bg-surface-container-low p-space-md text-center transition hover:bg-surface-container">
                      <span className="text-headline-lg text-ink" aria-hidden="true">
                        +
                      </span>
                      <span className="text-body-sm text-muted-foreground">{photo.hint}</span>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between">
                    <span className="text-label-sm uppercase text-muted-foreground">{photo.label}</span>
                    {photo.src && step === "photos" ? <Button variant="link">Remove</Button> : null}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section
            className={step === "photos" ? "opacity-40 transition-opacity duration-700" : "transition-opacity duration-700"}
          >
            <Block eyebrow="Details" title="What Koyun read" text={sheetTexts[step]}>
              <div className="max-w-2xl">
                <GarmentFields
                  form={form}
                  onChange={setField}
                  error={null}
                  types={sampleTypes}
                  reading={step === "analysing"}
                />
              </div>
            </Block>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-space-md">
            <Button variant="link">Discard draft</Button>
            <div className="flex flex-wrap gap-space-md">
              {step !== "photos" ? <Button variant="secondary">Change photos</Button> : null}
              {step === "photos" ? <Button onClick={() => show("analysing")}>Analyse</Button> : null}
              {step === "analysing" ? <Button onClick={() => show("review")}>Show the result</Button> : null}
              {step === "review" ? <Button>Save to wardrobe</Button> : null}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
