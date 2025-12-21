"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/organisms/header";
import { ColumnChart } from "@/components/atoms/charts/column-chart";
import { DonutChart } from "@/components/atoms/charts/donut-chart";
import { RingChart } from "@/components/atoms/charts/ring-chart";
//
import { MemberModel } from "@/core/models/MemberModel";
import { PATH } from "@/constants/PATH";
import membersSeeder from "@/core/seeders/members-seeder.json";
//
import { HomeListContent } from "@/components/species/home/components/home-list-content";

export default function AdminDashboardPage() {
  const router = useRouter();
  const gotoAddMemberPage = () => router.push(PATH.createMember);
  //
  return (
    <>
      <Header title="Dashboard" canGoBack={false} />
      {/*  */}
      <div className="container-fluid grid gap-6 pt-6">
        <section className="flex flex-col gap-6 px-4">
          <ColumnChart
            title="Members Registered"
            subtitle="Jan - Dec 2025"
            data={columnChartData}
            tooltipLabel="Members"
          />
          <DonutChart />
          <RingChart />
        </section>
        <main className="scroll-view">
          <p className="text-title-md">Recent members</p>
          <HomeListContent
            data={membersSeeder.slice(0, 10) as unknown as MemberModel[]}
          />
        </main>
      </div>
    </>
  );
}

const columnChartData = [
  { label: "Jan", value: 1867 },
  { label: "Feb", value: 1305 },
  { label: "Mar", value: 1237 },
  { label: "Apr", value: 1073 },
  { label: "May", value: 1209 },
  { label: "Jun", value: 1214 },
  { label: "Jul", value: 1542 },
  { label: "Aug", value: 1689 },
  { label: "Sep", value: 1421 },
  { label: "Oct", value: 1756 },
  { label: "Nov", value: 1623 },
  { label: "Dec", value: 1894 },
];
