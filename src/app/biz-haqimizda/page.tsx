import type { Metadata } from "next";
import Link from "next/link";
import { Building2, CheckCircle2, ChevronRight, Users } from "lucide-react";
import { LEADERSHIP } from "@/data/schoolData";

export const metadata: Metadata = {
  title: "Biz haqimizda | N1 IDUM",
  description:
    "N1 IDUM maktabining tarixi, missiyasi, rahbariyat tarkibi va ahil pedagogik jamoasi bilan tanishing.",
};

export default function AboutPage() {
  const director = LEADERSHIP.find((m) => m.isDirector);
  const deputies = LEADERSHIP.filter((m) => !m.isDirector);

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
            <span className="text-[#0C2540]">Biz haqimizda</span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C2540] sm:text-4xl">
            Biz haqimizda
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#0C2540]/80 sm:text-base">
            1-sonli ixtisoslashtirilgan davlat umumta&apos;lim maktabi —
            bilimga chanqoq yoshlar uchun zamonaviy va sifatli ta&apos;lim
            maskani.
          </p>
        </div>
      </section>

      {/* Maktab tarixi va missiyasi */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF6FF] px-3.5 py-1.5 text-xs font-bold text-[#0088FF]">
                <Building2 className="h-4 w-4" />
                <span>An&apos;ana va zamonaviylik uyg&apos;unligi</span>
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0C2540] sm:text-3xl">
                Maktab tarixi va missiyasi
              </h2>
              <p className="text-sm leading-relaxed text-[#0C2540]/80 sm:text-base">
                N1 IDUM 1998-yilda tashkil etilgan bo&apos;lib, bugungi kunga
                qadar minglab iqtidorli bitiruvchilarni katta hayotga uchirma
                qildi. Maktabimiz aniq va tabiiy fanlar, axborot texnologiyalari
                hamda xorijiy tillarni chuqurlashtirib o&apos;qitishga
                ixtisoslashgan.
              </p>
              <p className="text-sm leading-relaxed text-[#0C2540]/80 sm:text-base">
                Bizning asosiy missiyamiz — har bir o&apos;quvchining intellektual
                salohiyatini kashf etish, ularda mustaqil fikrlash, tanqidiy
                tahlil va jamoaviy ishlash ko&apos;nikmalarini shakllantirishdir.
              </p>

              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                {[
                  "Xalqaro standartlarga mos o'quv dasturi",
                  "Har bir o'quvchiga individual yondashuv",
                  "Zamonaviy IT va fan laboratoriyalari",
                  "Xavfsiz va ilhomlantiruvchi ta'lim muhiti",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 rounded-[12px] bg-[#F5F8FC] p-3 text-xs font-semibold text-[#0C2540]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0088FF]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[16px] border border-[#E2ECF5] bg-[#EEF6FF] shadow-[0_16px_40px_-14px_rgba(12,37,64,0.16)]">
                <img
                  src="/images/school-building.jpg"
                  alt="N1 IDUM maktab binosi"
                  className="h-56 w-full object-cover sm:h-96"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bizning Rahbariyat */}
      <section className="py-12 sm:py-16 bg-[#F5F8FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0C2540] sm:text-3xl">
              Bizning Rahbariyat
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              Maktab boshqaruvi va ta&apos;lim sifati uchun mas&apos;ul
              rahbarlar
            </p>
          </div>

          {/* Director Card (Centered Top) */}
          {director && (
            <div className="mx-auto max-w-xs">
              <article className="card-surface overflow-hidden rounded-[16px] border-2 border-[#0088FF]/25 bg-white text-center">
                <div className="h-56 w-full bg-[#DCEEFF]">
                  <img
                    src={director.image}
                    alt={`${director.name} — ${director.role}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-extrabold text-[#0C2540]">
                    {director.name}
                  </h3>
                  <p className="mt-1 text-xs font-bold text-[#0088FF]">
                    {director.role}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                    {director.bio}
                  </p>
                </div>
              </article>
            </div>
          )}

          {/* Visual Org-Chart Connector Lines (Desktop) */}
          <div className="hidden lg:block mx-auto max-w-4xl">
            <div className="mx-auto h-8 w-0.5 bg-[#BFD9F2]" />
            <div className="mx-auto h-0.5 w-2/3 bg-[#BFD9F2]" />
            <div className="grid grid-cols-3">
              <div className="flex justify-center">
                <div className="h-8 w-0.5 bg-[#BFD9F2]" />
              </div>
              <div className="flex justify-center">
                <div className="h-8 w-0.5 bg-[#BFD9F2]" />
              </div>
              <div className="flex justify-center">
                <div className="h-8 w-0.5 bg-[#BFD9F2]" />
              </div>
            </div>
          </div>

          {/* Deputy Directors Grid */}
          <div className="mt-6 lg:mt-0 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {deputies.map((member) => (
              <article
                key={member.id}
                className="card-surface overflow-hidden rounded-[16px] border border-[#E2ECF5] bg-white text-center"
              >
                <div className="h-52 w-full bg-[#EEF6FF]">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-extrabold text-[#0C2540]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-bold text-[#0088FF]">
                    {member.role}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Maktab jamoasi group photo */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0C2540] sm:text-3xl">
                Maktab jamoasi
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                O&apos;quvchilar muvaffaqiyati yo&apos;lida birlashgan 80 dan
                ortiq tajribali ustozlar
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF6FF] px-3.5 py-1.5 text-xs font-bold text-[#0088FF]">
              <Users className="h-4 w-4" />
              <span>Ahil pedagogik jamoa</span>
            </div>
          </div>

          <div className="overflow-hidden rounded-[16px] border border-[#E2ECF5] bg-[#F5F8FC] shadow-[0_16px_42px_-14px_rgba(12,37,64,0.16)]">
            <img
              src="/images/school-team.jpg"
              alt="N1 IDUM maktab jamoasi umumiy surati"
              className="h-52 w-full object-cover sm:h-[420px] lg:h-[480px]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
