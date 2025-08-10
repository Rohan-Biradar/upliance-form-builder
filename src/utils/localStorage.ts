import { FormSchema } from "../types";

const KEY = "upliance_forms";

export function loadFormsFromStorage(): FormSchema[] {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}

export function saveFormsToStorage(forms: FormSchema[]) {
  localStorage.setItem(KEY, JSON.stringify(forms));
}
