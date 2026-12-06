import type { Metadata } from "next";

import { Page } from "@/shared/components/koyun/layout";

import { GarmentNewLab } from "./garment-new-lab";

export const metadata: Metadata = {
  title: "New garment design lab — KoyunCo",
};

// Design lab for adding a garment (J2): sample data only. Not linked from the app menu and
// never calls the API. The real screen is GarmentSetup (src/features/garment/components/).
export default function GarmentNewLabPage() {
  return (
    <Page>
      <GarmentNewLab />
    </Page>
  );
}
