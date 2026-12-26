const videos = import.meta.glob<string>("../assets/projects/*.webm", {
  eager: true,
  import: "default",
  query: "?url",
});

export function getProjectVideo(filename?: string) {
  return filename ? videos[`../assets/projects/${filename}`] : undefined;
}
