// Resolves a file in /public/assets. Works at the site root or in a sub-folder.
export const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;
