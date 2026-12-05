import type { Metadata } from "next";

import { OutfitBuilderLab } from "./outfit-builder-lab";

export const metadata: Metadata = {
  title: "Outfit builder design lab — KoyunCo",
};

// Design lab for the outfit builder: sample data and simulated answers, full screen.
// Not linked from the app menu and never calls the API. The real route will live inside
// the (shell) route group, next to the sidebar (desktop) and above the bottom nav (mobile).
export default function OutfitBuilderLabPage() {
  return (
    <main>
      <OutfitBuilderLab />
    </main>
  );
}
