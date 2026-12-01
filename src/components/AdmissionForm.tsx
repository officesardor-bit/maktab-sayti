"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Send, AlertCircle } from "lucide-react";
import {
  submitAdmissionApplication,
  type AdmissionResponse,
} from "@/lib/admissions";

const GRADES = Array.from({ length: 11 }, (_, idx) => `${idx + 1}-sinf`);

export default function AdmissionForm() {
  const [studentName, setStudentName] = useState("");
  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [grade, setGrade] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] =
    useState<AdmissionResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!studentName.trim() || !parentName.trim() || !phone.trim() || !grade) {
      setError("Iltimos, barcha majburiy maydonlarni to'ldiring.");
      return;
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9) {
      setError("Iltimos, telefon raqamini to'g'ri kiriting (masalan: +998 90 123 45 67).");
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitAdmissionApplication({
        studentName: studentName.trim(),
        parentName: parentName.trim(),
        phone: phone.trim(),
        grade,
      });
      setSubmittedResult(response);
      setStudentName("");
      setParentName("");
      setPhone("");
      setGrade("");
    } catch {
      setError("Arizani yuborishda xatolik yuz berdi. Qaytadan urinib ko'ring.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-[16px] border border-[#BFDDFB] bg-[#CBE6FF]/65 p-4 sm:p-8 shadow-[0_12px_32px_-12px_rgba(12,37,64,0.12)]">
      <div className="mb-5 sm:mb-6">
        <h3 className="text-xl font-extrabold text-[#0C2540] sm:text-2xl">
          Onlayn ariza topshirish
        </h3>
        <p className="mt-1 text-sm text-[#0C2540]/75">
          Ma&apos;lumotlarni kiriting — qabul komissiyamiz tez orada siz bilan
          bog&apos;lanadi.
        </p>
      </div>

      {submittedResult && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-[14px] border border-emerald-200 bg-emerald-50 p-4 text-emerald-900 shadow-xs"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div className="text-sm">
            <p className="font-bold">
              Arizangiz muvaffaqiyatli qabul qilindi!
            </p>
            <p className="mt-1 text-emerald-800">
              <strong>{submittedResult.data.studentName}</strong> (
              {submittedResult.data.grade}) uchun ro&apos;yxat raqami:{" "}
              <span className="font-mono font-bold">
                {submittedResult.applicationId}
              </span>
              . Mutaxassislarimiz {submittedResult.data.phone} raqami orqali
              aloqaga chiqishadi.
            </p>
          </div>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-center gap-2.5 rounded-[12px] border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="studentName"
              className="mb-1.5 block text-xs font-bold text-[#0C2540]"
            >
              O&apos;quvchining F.I.Sh
            </label>
            <input
              id="studentName"
              type="text"
              required
              autoComplete="name"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Masalan: Karimov Azizbek"
              className="min-h-[48px] w-full rounded-[10px] border border-[#C6DCF2] bg-white px-4 py-3 text-base sm:text-sm text-[#0C2540] placeholder:text-slate-400 focus:border-[#0088FF] focus:outline-none focus:ring-2 focus:ring-[#0088FF]/20"
            />
          </div>

          <div>
            <label
              htmlFor="parentName"
              className="mb-1.5 block text-xs font-bold text-[#0C2540]"
            >
              Ota-onaning ismi
            </label>
            <input
              id="parentName"
              type="text"
              required
              value={parentName}
              onChange={(e) => setParentName(e.target.value)}
              placeholder="Masalan: Karimova Dilnoza"
              className="min-h-[48px] w-full rounded-[10px] border border-[#C6DCF2] bg-white px-4 py-3 text-base sm:text-sm text-[#0C2540] placeholder:text-slate-400 focus:border-[#0088FF] focus:outline-none focus:ring-2 focus:ring-[#0088FF]/20"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-xs font-bold text-[#0C2540]"
            >
              Telefon raqami
            </label>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+998 90 123 45 67"
              className="min-h-[48px] w-full rounded-[10px] border border-[#C6DCF2] bg-white px-4 py-3 text-base sm:text-sm text-[#0C2540] placeholder:text-slate-400 focus:border-[#0088FF] focus:outline-none focus:ring-2 focus:ring-[#0088FF]/20"
            />
          </div>

          <div>
            <label
              htmlFor="grade"
              className="mb-1.5 block text-xs font-bold text-[#0C2540]"
            >
              Sinfni tanlang
            </label>
            <select
              id="grade"
              required
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="min-h-[48px] w-full rounded-[10px] border border-[#C6DCF2] bg-white px-4 py-3 text-base sm:text-sm text-[#0C2540] focus:border-[#0088FF] focus:outline-none focus:ring-2 focus:ring-[#0088FF]/20"
            >
              <option value="">Sinfni tanlang</option>
              {GRADES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#0C2540] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#153a63] active:scale-[0.99] disabled:opacity-70 cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Yuborilmoqda...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Ariza jo&apos;natish
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
