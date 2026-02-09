"use client";

import { signOut } from "next-auth/react";

export default function SignOutButton() {
  return (
    <>
      <h2 style={{ cursor: "pointer" }} onClick={() => signOut()}>
        {" "}
        Log out
      </h2>
    </>
  );
}

{
  /* 
  const currentLocationId = localStorage.getItem("currentLocationId");
    if (currentLocationId) {
      const currentLocation = locations.find(
        (location) => location.id === Number(currentLocationId),
      );
      setCurrentLocation(currentLocation);
    } else {
      localStorage.setItem("currentLocationId", String(locations[0].id));
      setCurrentLocation(locations[0]);
    }

     useEffect(() => {
    const currentLocationId = localStorage.getItem("currentLocationId");
    if (currentLocationId) {
      const currentLocation = locations.find(
        (location) => location.id === Number(currentLocationId),
      );
      setCurrentLocation(currentLocation);
    } else {
      localStorage.setItem("currentLocationId", String(locations[0].id));
      setCurrentLocation(locations[0]);
    }
  }, [locations]);

  */
}
