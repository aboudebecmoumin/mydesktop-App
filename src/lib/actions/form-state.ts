/**
 * Shared form state shapes. Kept outside the `"use server"` modules because
 * those files may only export async functions.
 */

export type LeadFormState = {
  status: "idle" | "success" | "error";
  message: string;
};

export const emptyLeadFormState: LeadFormState = {
  status: "idle",
  message: "",
};

export type AuthFormState = { error: string | null };

export const emptyAuthFormState: AuthFormState = { error: null };

export type AdminFormState = {
  status: "idle" | "success" | "error";
  message: string;
};

export const emptyAdminFormState: AdminFormState = {
  status: "idle",
  message: "",
};
