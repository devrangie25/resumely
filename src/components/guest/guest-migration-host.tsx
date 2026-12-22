"use client";

import { useEffect, useState } from "react";

import { GuestMigrationDialog } from "@/components/guest/guest-migration-dialog";
import { listResumes } from "@/lib/guest/repository";

export function GuestMigrationHost() {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void listResumes().then((rows) => {
      if (!cancelled && rows.length > 0) {
        setCount(rows.length);
        setOpen(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <GuestMigrationDialog
      open={open}
      resumeCount={count}
      onOpenChange={setOpen}
    />
  );
}