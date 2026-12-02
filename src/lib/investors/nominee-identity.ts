/** The per-firm switch for the nominee form's Identity Number layout (see feature-flags.ts). */
export const NOMINEE_IDENTITY_FLAG = "nomineeIdentityNumber";

/** Words the nominee form and the client page use, by layout. */
export function nomineeWords(identityNumber: boolean) {
  return identityNumber
    ? { idLabel: "Identity Number", idPlaceholder: "Identity number", docLabel: "Document Upload", docButton: "Upload document", docOnFile: "Document on file" }
    : { idLabel: "PAN no", idPlaceholder: "ABCDE1234F", docLabel: "PAN document", docButton: "Upload PAN", docOnFile: "PAN document on file" };
}
