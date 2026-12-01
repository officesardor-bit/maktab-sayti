import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Info,
} from "lucide-react";
import { ADMISSION_STEPS, REQUIRED_DOCUMENTS } from "@/data/schoolData";
import AdmissionForm from "@/components/AdmissionForm";

export const metadata: Metadata = {
  title: "Qabul-2027 | N1 IDUM",
  description:
    "N1 IDUM 2026–2027 o'quv yili qabul shartlari, kerakli hujjatlar ro'yxati va onlayn ariza topshirish sahifasi.",
};

export default function AdmissionPage() {
  return (
    <div className="bg-[#F5F8FC]">
      {/* Page Banner */}
      <section className="bg-gradient-to-br from-[#CBE6FF] via-[#E5F2FF] to-[#F5F8FC] py-12 sm:py-16 border-b border-[#DCEBFF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0088FF]">
            <Link href="/" className="hover:underline">
              Bosh sahifa
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#0C2540]">Qabul-2027</span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C2540] sm:text-4xl">
            Qabul-2027
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#0C2540]/80 sm:text-base">
            2026–2027 o&apos;quv yili uchun 1-sinfdan 11-sinfgacha bo&apos;lgan
            iqtidorli o&apos;quvchilarni qabul qilish jarayoni boshlandi.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* O'quvchilarni qabul qilish shartlari & Kerakli hujjatlar */}
          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 rounded-[16px] border border-[#E2ECF5] bg-[#F5F8FC] p-5 sm:p-8">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#0088FF]/10 text-[#0088FF]">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0C2540]">
                O&apos;quvchilarni qabul qilish shartlari
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#0C2540]/80 sm:text-base">
                N1 IDUMga o&apos;quvchilar suhbat va diagnostik test natijalari
                asosida qabul qilinadi. 1-sinfga 7 yoshga to&apos;lgan bolalar,
                yuqori sinflarga esa matematika, ona tili va ingliz tili
                fanlaridan bazaviy bilimga ega nomzodlar tanlab olinadi.
              </p>
              <div className="mt-5 flex items-start gap-2.5 rounded-[12px] bg-white p-4 border border-[#DCEBFF] text-xs text-slate-600">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0088FF]" />
                <span>
                  Hujjatlar har yili 1-iyundan 25-avgustga qadar qabul
                  qilinadi. Onlayn ariza topshirgan nomzodlarga suhbat sanasi
                  SMS orqali yuboriladi.
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-[16px] border border-[#DCEBFF] bg-[#EEF6FF] p-5 sm:p-8">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-white text-[#0088FF] shadow-xs">
                <FileText className="h-5 w-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0C2540]">
                Kerakli hujjatlar
              </h2>
              <p className="mt-1.5 text-sm text-[#0C2540]/75">
                Qabul komissiyasiga quyidagi 5 ta hujjat taqdim etiladi:
              </p>
              <ul className="mt-5 space-y-3">
                {REQUIRED_DOCUMENTS.map((doc, idx) => (
                  <li
                    key={doc}
                    className="flex items-start gap-3 rounded-[12px] bg-white px-4 py-3 text-sm font-semibold text-[#0C2540] shadow-2xs"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0088FF]" />
                    <span>
                      <span className="mr-1.5 font-bold text-[#0088FF]">
                        {idx + 1}.
                      </span>
                      {doc}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Qabul bosqichlari (3-step horizontal visual stepper) */}
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0C2540] sm:text-3xl">
                Qabul bosqichlari
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                O&apos;qishga kirish jarayoni 3 ta sodda va shaffof bosqichdan
                iborat
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
              {ADMISSION_STEPS.map((item, idx) => (
                <div key={item.step} className="relative flex items-stretch">
                  <div className="card-surface flex w-full flex-col justify-between rounded-[16px] border border-[#DCEBFF] bg-[#F5F8FC] p-4 sm:p-6">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#0088FF] text-sm font-extrabold text-white shadow-xs">
                          {item.step}
                        </span>
                        {idx < ADMISSION_STEPS.length - 1 && (
                          <ArrowRight className="hidden md:block h-5 w-5 text-[#0088FF]" />
                        )}
                      </div>
                      <h3 className="mt-4 text-lg font-extrabold text-[#0C2540]">
                        {item.step}. {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#0C2540]/75">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Onlayn ariza topshirish form */}
          <div className="mx-auto max-w-3xl pt-2">
            <AdmissionForm />
          </div>
        </div>
      </section>
    </div>
  );
}
