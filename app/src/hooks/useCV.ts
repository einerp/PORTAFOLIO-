import { trpc } from "@/providers/trpc";

export function useDownloadCV() {
  const isStaticBuild = import.meta.env.VITE_STATIC_BUILD === "true";
  const { data: latestCv, isLoading } = trpc.cv.getLatest.useQuery(undefined, {
    enabled: !isStaticBuild,
  });

  const downloadCV = () => {
    if (!latestCv) return;

    const byteCharacters = atob(latestCv.fileData);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: latestCv.fileType });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = latestCv.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return { latestCv, isLoading, downloadCV };
}
