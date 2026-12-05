import type { Metadata } from "next";

import { Page } from "@/shared/components/koyun/layout";

import { CollectionLab } from "./collection-lab";

export const metadata: Metadata = {
  title: "Collection design lab — KoyunCo",
};

// Design lab for a single collection's page: sample data only. Not linked from the app menu
// and never calls the API. The lab lays out its own bands (Container and Section), so the page
// adds no padding.
export default function CollectionLabPage() {
  return (
    <Page>
      <CollectionLab />
    </Page>
  );
}
