import { getSelectedLocation } from "@/libs/actions";

import SignOutButton from "./SignOutButton";

export async function TopBar() {
  const selectedLocation = await getSelectedLocation();

  return (
    <div
      style={{
        backgroundColor: "aquamarine",
        display: "flex",
        justifyContent: "space-between",
        fontSize: "20px",
        padding: "5px",
        color: "purple",
        height: "50px",
        marginTop: 0,
      }}
    >
      <>
        <h2> Eat Go</h2>
        <h2>{selectedLocation?.location.name}</h2>
        <SignOutButton />
      </>
    </div>
  );
}
