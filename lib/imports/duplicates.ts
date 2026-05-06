import { RawImport } from "@/lib/domain/types";

export function isDuplicateImport(
  existingImports: Pick<RawImport, "importHash" | "activityId" | "clubId">[],
  importHash: string
) {
  return existingImports.some((item) => item.importHash === importHash);
}
