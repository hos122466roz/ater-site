import { create } from "zustand";

interface DeleteModalState {
  isOpen: boolean;
  itemName: string | null;
  api: string;
  getData: (() => void | Promise<void>) | null;
  openDeleteModal: (
    api: string,
    getData: () => void | Promise<void>,
    itemName?: string,
  ) => void;
  closeDeleteModal: () => void;
}

export const useDeleteModal = create<DeleteModalState>((set) => ({
  isOpen: false,
  itemName: null,
  api: "",
  getData: null,

  openDeleteModal: (api, getData, itemName) =>
    set({
      isOpen: true,
      api,
      getData,
      itemName: itemName ?? null,
    }),

  closeDeleteModal: () =>
    set({
      isOpen: false,
      api: "",
      itemName: null,
    }),
}));