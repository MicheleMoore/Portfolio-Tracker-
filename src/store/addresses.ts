"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AddressRecord } from "@/lib/types";

type AddressStore = {
  addresses: AddressRecord[];
  setAddresses: (addresses: AddressRecord[]) => void;
  addAddresses: (addresses: string[]) => void;
  updateLabel: (address: string, label: string) => void;
  removeAddress: (address: string) => void;
};

export const useAddressStore = create<AddressStore>()(
  persist(
    (set) => ({
      addresses: [],
      setAddresses: (addresses) => set({ addresses }),
      addAddresses: (incoming) =>
        set((state) => {
          const next = [...state.addresses];

          incoming.forEach((address) => {
            if (!next.find((entry) => entry.address === address)) {
              next.push({
                address,
                label: `OP_NET Wallet ${next.length + 1}`
              });
            }
          });

          return { addresses: next };
        }),
      updateLabel: (address, label) =>
        set((state) => ({
          addresses: state.addresses.map((entry) =>
            entry.address === address ? { ...entry, label } : entry
          )
        })),
      removeAddress: (address) =>
        set((state) => ({
          addresses: state.addresses.filter((entry) => entry.address !== address)
        }))
    }),
    {
      name: "portfolio-tracker-addresses"
    }
  )
);
