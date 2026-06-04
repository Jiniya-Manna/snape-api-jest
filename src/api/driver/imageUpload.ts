import FormData from "form-data";
import fs from "fs";
import path from "path";
import { apiClient } from "../../utils/axios-client";
import { driverRoutes } from "../../routes/driverRoutes";
import { testEnv } from "../../utils/test-env";

export async function imageUpload(imgPath: string, name: string) {
  const form = new FormData();
  const filePath = path.join(process.cwd(), imgPath);
  const imageStream = fs.createReadStream(filePath);
  form.append("uploadTo", 1);
  form.append("folder", "snapeimages");
  form.append("fileName", name);
  form.append("file", imageStream);

  const imageUploadHeaders = {
    "accept-encoding": "gzip",
    connection: "Keep-Alive",
    host: new URL(testEnv.BASE_URL).hostname,
    "user-agent": "okhttp/5.0.0-alpha.2",
    ...form.getHeaders(),
  };

  const imageUploadResponse = await apiClient.post(
    driverRoutes.imageUpload,
    form,
    { headers: imageUploadHeaders }
  );
  return imageUploadResponse;
}
