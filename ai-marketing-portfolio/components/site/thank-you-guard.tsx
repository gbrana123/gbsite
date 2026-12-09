"use client";

import { useEffect, useState } from "react";

export function ThankYouGuard({ children }: { children: React.ReactNode }) {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const submitted = sessionStorage.getItem("grownep-form-submitted");
    if (submitted === "1") {
      sessionStorage.removeItem("grownep-form-submitted");
      setAllowed(true);
    } else {
      window.location.replace("/");
    }
  }, []);

  if (!allowed) return null;
  return children;
}
