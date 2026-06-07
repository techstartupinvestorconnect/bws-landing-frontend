import type { ApiSuccessResponse } from '@/types/api/common';

export type FileUploadData = {
  file_id: number;
};

export type FileUploadResponse = ApiSuccessResponse<FileUploadData>;
