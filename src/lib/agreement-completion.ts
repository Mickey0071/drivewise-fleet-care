/** A saved agreement stays successful even if its optional preview fails. */
export async function completeSavedAgreement(options: {
  close: () => void;
  refresh: () => void;
  preview: () => Promise<void>;
  previewFailed: (error: unknown) => void;
}): Promise<void> {
  options.close();
  options.refresh();
  try {
    await options.preview();
  } catch (error) {
    options.previewFailed(error);
  }
}