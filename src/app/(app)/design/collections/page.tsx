import type { Metadata } from "next";

import { CollectionsLab } from "./collections-lab";

export const metadata: Metadata = {
  title: "Collections design lab — KoyunCo",
};

// Design lab for the collections list: sample data and a live switch to judge it with few or
// many collections. Not linked from the app menu and never calls the API. What is chosen here
// becomes pieces and moves to the real collections page.
export default function CollectionsLabPage() {
  return (
    <main className="min-h-svh bg-background text-foreground">
      <CollectionsLab />
    </main>
  );
}
