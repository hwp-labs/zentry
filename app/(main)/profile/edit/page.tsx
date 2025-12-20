"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckIcon } from "lucide-react";
//
import { Button } from "@/components/shadcn/ui/button";
import { Header } from "@/components/organisms/header";
import { FormBuilder } from "@/components/molecules/form-builder";
import { TextInput } from "@/components/molecules/form-builder/ui/text-input";
import { AvatarUploader } from "@/components/atoms/avatar-uploader";
import { BottomSheet } from "@/components/atoms/bottom-sheet";
import { PATH } from "@/constants/PATH";

export default function EditProfilePage() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  // const handleEditSurvey = () => router.push(PATH.updatePassword);
  const handleEditSurvey = () => setOpen(true);
  const handleSave = () => alert("Saved!");
  //
  return (
    <>
      <Header title="Edit profile" />
      <div className="container-fluid mt-4">
        <main className="scroll-view">
          <FormBuilder.Root
            title="Fill in the form details below"
            description="Required fields are labeled with asterisk (*)"
          >
            <AvatarUploader src="/images/my-avatar.png" />
            <TextInput
              name="surname"
              label="Full Name"
              placeholder="John Doe"
            />
            <TextInput
              name="email"
              type="email"
              label="Email Address"
              placeholder="Ex. person@domain.com"
            />
            <TextInput
              name="telephone"
              type="tel"
              label="Phone Number"
              placeholder="+234"
            />
          </FormBuilder.Root>
        </main>
        <footer className="flex-center-end content-fluid fixed bottom-0 flex gap-4 border-t bg-white p-4">
          <Button onClick={handleEditSurvey} variant="link">
            Update Password
          </Button>
          <Button onClick={handleSave} className="flex items-center gap-2">
            <CheckIcon size={24} />
            Save
          </Button>
        </footer>
      </div>

      <BottomSheet open={open} setOpen={setOpen}>
        BottomSheetContent
      </BottomSheet>
    </>
  );
}
