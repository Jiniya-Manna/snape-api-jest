import { z } from "zod";

const testEnvSchema = z.object({
  // API BASE URL
  BASE_URL: z.string().min(1, "BASE_URL is required"),
  ODOMETER_IMAGE: z.string().min(1, "ODOMETER_IMAGE is required"),
  VEHICLE_ID: z.string().min(1, "VEHICLE_ID is required"),
  DRIVER_MOBILE: z.string().min(1, "MOBILE is required"),
  STORE_ID: z.string().min(1, "STORE_ID is required"),
  CITY_ID: z.string().min(1, "CITY_ID is required"),
  CUSTOMER_ID: z.string().min(1, "CUSTOMER_ID is required"),
  CUSTOMER_MOBILE: z.string().min(1, "CUSTOMER_MOBILE is required"),
  CUSTOMER_EMAIL: z.string().min(1, "CUSTOMER_EMAIL is required"),
  CUSTOMER_NAME: z.string().min(1, "CUSTOMER_NAME is required"),
  MQTT_HOST: z.string().min(1, "MQTT_HOST is required"),
  MQTT_PORT: z.string().min(1, "MQTT_PORT is required"),
  MQTT_USERNAME: z.string().min(1, "MQTT_USERNAME is required"),
  MQTT_PASSWORD: z.string().min(1, "MQTT_PASSWORD is required"),
  DRIVER_ID: z.string().min(1, "DRIVER_ID is required"),
  GRPC_HOST: z.string().min(1, "GRPC_HOST is required"),
  CATEGORY_ID: z.string().min(1, "CATEGORY_ID is required"),
  IS_BACKEND_ISSUE: z.string().min(1, "IS_BACKEND_ISSUE is required"),
  MONGO_URL: z.string().min(1, "MONGO_URL is required"),
  VEHICLE_PLATE_NO_1: z.string().min(1, "VEHICLE_PLATE_NO_1 is required"),
  VEHICLE_PLATE_NO_2: z.string().min(1, "VEHICLE_PLATE_NO_2 is required"),
  DRIVER_MOB_2: z.string().min(1, "DRIVER_MOB_2 is required"),
  UPLOADED_IMAGE_URL: z.string().min(1, "UPLOADED_IMAGE_URL is required"),
  SUPER_ADMIN_EMAIL: z.string().min(1, "SUPER_ADMIN_EMAIL is required"),
  SUPER_ADMIN_PASSWORD: z.string().min(1, "SUPER_ADMIN_PASSWORD is required"),
  STORE_NAME: z.string().min(1, "STORE_NAME is required"),
  PLAN_ID: z.string().min(1, "PLAN_ID is required"),
  PLAN_NAME: z.string().min(1, "PLAN_NAME is required"),
  VEHICLE_ID_2: z.string().min(1, "VEHICLE_ID_2 is required"),
  STORE_ID_2: z.string().min(1, "STORE_ID_2 is required"),
  VEHICLE_ID_DIFF_HUB: z.string().min(1, "VEHICLE_ID_DIFF_HUB is required"),
  STORE_ID_DIFF_HUB: z.string().min(1, "STORE_ID_DIFF_HUB is required"),
  PREMIUM_VEHICLE_ID: z.string().min(1, "PREMIUM_VEHICLE_ID is required"),
  APP_VERSION: z.string().min(1, "APP_VERSION is required"),
  COUNTRY_ID: z.string().min(1, "COUNTRY_ID is required"),
  TIMEOUT: z.coerce.number().min(1, "TIMEOUT is required"),
  VEHICLE_TYPE_NAME_CITY: z
    .string()
    .min(1, "VEHICLE_TYPE_NAME_CITY is required"),
  VEHICLE_TYPE_NAME_PREMIUM: z
    .string()
    .min(1, "VEHICLE_TYPE_NAME_PREMIUM is required"),

  // TESTING
  AWS_REGION: z.string().min(1, "AWS_REGION required"),
  AWS_BUCKET_NAME: z.string().min(1, "AWS_BUCKET_NAME required"),
  AWS_BUCKET_UPLOAD_PATH: z.string().min(1, "AWS_BUCKET_UPLOAD_PATH required"),
  AWS_BUCKET_PUBLIC_URL: z.string().min(1, "AWS_BUCKET_PUBLIC_URL required"),
  AWS_REPORT_UPLOAD: z.boolean(),
  JEST_HTML_REPORTER_FILE_NAME: z
    .string()
    .min(1, "JEST_HTML_REPORTER_FILE_NAME required"),
});

type TestEnvSchema = z.infer<typeof testEnvSchema>;

export const testEnv: TestEnvSchema = testEnvSchema.parse({
  BASE_URL: process.env.BASE_URL,
  ODOMETER_IMAGE: process.env.ODOMETER_IMAGE,
  VEHICLE_ID: process.env.VEHICLE_ID,
  DRIVER_MOBILE: process.env.DRIVER_MOBILE,
  STORE_ID: process.env.STORE_ID,
  CITY_ID: process.env.CITY_ID,
  CUSTOMER_ID: process.env.CUSTOMER_ID,
  CUSTOMER_MOBILE: process.env.CUSTOMER_MOBILE,
  CUSTOMER_EMAIL: process.env.CUSTOMER_EMAIL,
  CUSTOMER_NAME: process.env.CUSTOMER_NAME,
  MQTT_HOST: process.env.MQTT_HOST,
  MQTT_PORT: process.env.MQTT_PORT,
  MQTT_USERNAME: process.env.MQTT_USERNAME,
  MQTT_PASSWORD: process.env.MQTT_PASSWORD,
  DRIVER_ID: process.env.DRIVER_ID,
  GRPC_HOST: process.env.GRPC_HOST,
  CATEGORY_ID: process.env.CATEGORY_ID,
  IS_BACKEND_ISSUE: process.env.IS_BACKEND_ISSUE,
  MONGO_URL: process.env.MONGO_URL,
  VEHICLE_PLATE_NO_1: process.env.VEHICLE_PLATE_NO_1,
  VEHICLE_PLATE_NO_2: process.env.VEHICLE_PLATE_NO_2,
  DRIVER_MOB_2: process.env.DRIVER_MOB_2,
  UPLOADED_IMAGE_URL: process.env.UPLOADED_IMAGE_URL,
  SUPER_ADMIN_EMAIL: process.env.SUPER_ADMIN_EMAIL,
  SUPER_ADMIN_PASSWORD: process.env.SUPER_ADMIN_PASSWORD,
  STORE_NAME: process.env.STORE_NAME,
  PLAN_ID: process.env.PLAN_ID,
  PLAN_NAME: process.env.PLAN_NAME,
  VEHICLE_ID_2: process.env.VEHICLE_ID_2,
  STORE_ID_2: process.env.STORE_ID_2,
  VEHICLE_ID_DIFF_HUB: process.env.VEHICLE_ID_DIFF_HUB,
  STORE_ID_DIFF_HUB: process.env.STORE_ID_DIFF_HUB,
  VEHICLE_TYPE_NAME_CITY: process.env.VEHICLE_TYPE_NAME_CITY,
  VEHICLE_TYPE_NAME_PREMIUM: process.env.VEHICLE_TYPE_NAME_PREMIUM,
  PREMIUM_VEHICLE_ID: process.env.PREMIUM_VEHICLE_ID,
  APP_VERSION: process.env.APP_VERSION,
  TIMEOUT: process.env.TIMEOUT,
  COUNTRY_ID: process.env.COUNTRY_ID,

  // TESTING
  AWS_REGION: process.env.AWS_REGION,
  AWS_BUCKET_NAME: process.env.AWS_BUCKET_NAME,
  AWS_BUCKET_UPLOAD_PATH: process.env.AWS_BUCKET_UPLOAD_PATH,
  AWS_BUCKET_PUBLIC_URL: process.env.AWS_BUCKET_PUBLIC_URL,
  AWS_REPORT_UPLOAD: process.env.AWS_REPORT_UPLOAD === "true",
  JEST_HTML_REPORTER_FILE_NAME:
    process.env.JEST_HTML_REPORTER_FILE_NAME || "test.html",
});
