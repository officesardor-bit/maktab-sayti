export interface AdmissionPayload {
  studentName: string;
  parentName: string;
  phone: string;
  grade: string;
}

export interface AdmissionResponse {
  success: boolean;
  applicationId: string;
  submittedAt: string;
  data: AdmissionPayload;
}

/**
 * Arizani yuborish uchun ajratilgan xizmat funksiyasi.
 * Keyinchalik haqiqiy backend API (/api/admissions) ga ulash uchun tayyor struktura.
 */
export async function submitAdmissionApplication(
  payload: AdmissionPayload
): Promise<AdmissionResponse> {
  // Backend ulanishini imitatsiya qilish (keyinchalik fetch('/api/admissions', ...) bilan almashtiriladi)
  await new Promise((resolve) => setTimeout(resolve, 650));

  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return {
    success: true,
    applicationId: `IDUM-2027-${randomSuffix}`,
    submittedAt: new Date().toISOString(),
    data: payload,
  };
}
