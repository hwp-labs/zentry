"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronRightIcon,
  HomeIcon,
  PhoneOutgoingIcon,
  Calendar1Icon,
} from "lucide-react";
import { Header } from "@/components/organisms/header";
import { SearchBar } from "@/components/organisms/search-bar";
import { Fab } from "@/components/organisms/fab";
import { ChipsReset } from "@/components/atoms/chips/chips-reset";
import { ListBuilder } from "@/components/molecules/list-builder";
import { SortBy } from "@/components/molecules/sort-by";
import { FilerBy } from "@/components/molecules/filter-by";
import { randomAvatarUrlBySex } from "@/utils/common.util";
import { selectorUtil } from "@/utils/selector.util";
import { PATH } from "@/constants/PATH";
//
import { MemberModel } from "@/core/models/MemberModel";
import { MemberPipe } from "@/core/pipes/MemberPipe";
import { HouseEnum } from "@/core/enums/HouseEnum";
import { GroupEnum } from "@/core/enums/GroupEnum";
import { DepartmentEnum } from "@/core/enums/DepartmentEnum";
import membersSeeder from "@/core/seeders/members-seeder.json";
//

export default function MembersPage() {
  const router = useRouter();
  const gotoMemberDetailsPage = (id: unknown) =>
    router.push(PATH.MemberDetails(id));
  const gotoAddMemberPage = () => router.push(PATH.createMember);
  //
  return (
    <>
      <Header title="All members" />
      {/*  */}
      <div className="container-fluid grid gap-6 pt-6">
        <SearchBar />
        {/*  */}
        <section className="horizontal-scroll px-4">
          <ChipsReset />
          <SortBy
            name="sortBy"
            defaultValue="date-desc"
            data={[
              { label: "Name (A-z)", value: "name-asc" },
              { label: "Name (Z-a)", value: "name-desc" },
              { label: "Date (A-z)", value: "date-asc" },
              { label: "Date (Z-a)", value: "date-desc" },
            ]}
          />
          <FilerBy
            name="house"
            label="House"
            defaultValues={["FAVOUR"]}
            data={selectorUtil.fromEnum(HouseEnum)}
          />
          <FilerBy
            name="group"
            label="Group"
            defaultValues={["GROUP_2","MEN"]}
            data={selectorUtil.fromEnum(GroupEnum)}
          />
          <FilerBy
            name="department"
            label="Department"
            defaultValues={["MEDIA", "ICT", "PROGRAMS_ARM"]}
            data={selectorUtil.fromEnum(DepartmentEnum)}
          />
        </section>
        {/*  */}
        <main className="scroll-view">
          {(membersSeeder as unknown as MemberModel[]).map((item, i) => {
            const Item = new MemberPipe(item);
            const avatarUrl = randomAvatarUrlBySex(item.gender || "Female");
            //
            return (
              <ListBuilder.Container
                key={i}
                onClick={() => gotoMemberDetailsPage(item.id)}
              >
                <ListBuilder.Avatar src={avatarUrl} alt={item.surname} />
                <ListBuilder.Content>
                  <ListBuilder.Headline text={Item.DisplayName} />
                  <ListBuilder.Baseline>
                    <PhoneOutgoingIcon size={14} />
                    {item.telephone1}
                    <Calendar1Icon size={16} />
                    {Item.BirthDate}
                  </ListBuilder.Baseline>
                </ListBuilder.Content>
                <ChevronRightIcon size={20} className="text-muted-foreground" />
              </ListBuilder.Container>
            );
          })}
        </main>
      </div>
      {/*  */}
      <Fab onClick={gotoAddMemberPage} />
    </>
  );
}
