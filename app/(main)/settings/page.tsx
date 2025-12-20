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

export default function SettingsPage() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const handleEditSurvey = () => setOpen(true);
  const handleSave = () => alert("Saved!");
  const handleSavePassword = () => {
    alert("Saved!");
    router.push(PATH.login);
  };
  //
  return (
    <>
      <Header title="Settings" />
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
        <FormBuilder.Root
          title="Update password"
          description="Required fields are labeled with asterisk (*)"
        >
          <TextInput
            name="password"
            label="Current Password"
            type="password"
            placeholder="********"
          />
          <TextInput
            name="password"
            label="New Password"
            type="password"
            placeholder="********"
          />
          <TextInput
            name="passwordConfirmation"
            label="Confirm Password"
            type="password"
            placeholder="********"
          />
          <Button onClick={handleSavePassword} className="h-[40px]">
            Save
          </Button>
        </FormBuilder.Root>
      </BottomSheet>
    </>
  );
}
