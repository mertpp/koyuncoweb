import type { Metadata } from "next";

import { Page } from "@/shared/components/koyun/layout";

import { GarmentLab } from "./garment-lab";

export const metadata: Metadata = {
  title: "Garment detail design lab — KoyunCo",
};

// Design lab for the garment detail page: sample data only. Not linked from the app menu and
// never calls the API. Self-contained on purpose: nothing here is a shared piece yet, so it
// can be dropped without touching the rest of the app. The lab lays out its own bands
// (Container and Section), so the page adds no padding.
export default function GarmentLabPage() {
  return (
    <Page>
      <GarmentLab />
    </Page>
  );
}
