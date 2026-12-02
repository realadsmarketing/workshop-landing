// Antepone la subcarpeta de GitHub Pages a los archivos de /public.
export const asset = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
