// frontend/src/helpers/http/axiosInstance.ts
//
// Single Axios instance — config, token injection, interceptors

import axios from "axios";
import type {
  AxiosInstance,
  AxiosResponse,
} from "axios";

const API_URL = import.meta.env.VITE_API_URL || "";

/* ----------------------------------------------------------
   Create dedicated instance
---------------------------------------------------------- */
const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});


/* ----------------------------------------------------------
   Response Interceptor — handle errors
   ไม่ redirect เอง — ให้ AuthProtected จัดการ
---------------------------------------------------------- */
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    if (!error.response) {
      return Promise.reject({
        message: error.message ?? "Network Error",
        statusCode: 0,
      });
    }

    const { status, data } = error.response;

    // 401 → session expired จริง (JWT หมดอายุ / ไม่มี cookie)
    // PIN error ตอบ 403 + pinError flag → ไม่เข้าเงื่อนไขนี้
    if (status === 401) {
      sessionStorage.removeItem("authUser");
      const isLogin = error.config?.url?.includes("/login");
      if (!isLogin) window.dispatchEvent(new Event("plasm:session-expired"));
    }

    const errorMessages: Record<number, string> = {
      400: data?.message ?? "Bad Request",
      401: data?.message ?? "ไม่ได้รับอนุญาต",
      403: data?.message ?? "ไม่มีสิทธิ์เข้าถึง",
      404: "ไม่พบข้อมูลที่ร้องขอ",
      409: data?.message ?? "ข้อมูลซ้ำ",
      413: 'ไฟล์แนบมีขนาดใหญ่เกินไป — ลดจำนวนหรือขนาดไฟล์แล้วลองอีกครั้ง',
      500: "Internal Server Error",
    };

    return Promise.reject({
      message: errorMessages[status] ?? data?.message ?? "Unexpected Error",
      statusCode: status,
      errors: data?.errors,
    });
  },
);



export default axiosInstance;
