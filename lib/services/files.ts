import { API_ENDPOINTS, FILE_TYPE_IDS } from '@/config/api';
import { apiRequest } from '@/lib/api';
import type { FileUploadData, FileUploadResponse } from '@/types/api';

export async function uploadFile(
  file: File,
  fileTypeId: number,
): Promise<FileUploadResponse> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('file_type_id', String(fileTypeId));

  return apiRequest<FileUploadData>(API_ENDPOINTS.files.upload, {
    method: 'POST',
    body: formData,
  });
}

export async function uploadPitchDeck(file: File): Promise<FileUploadResponse> {
  return uploadFile(file, FILE_TYPE_IDS.pitchDeck);
}
