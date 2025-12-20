"use client";

import { useRouter } from "next/navigation";
import { CheckIcon } from "lucide-react";
import { Button } from "@/components/shadcn/ui/button";
import { Header } from "@/components/organisms/header";
import { FormBuilder } from "@/components/molecules/form-builder";
import { TextInput } from "@/components/molecules/form-builder/ui/text-input";
import { AvatarUploader } from "@/components/atoms/avatar-uploader";
import { PATH } from "@/constants/PATH";

export default function UpdatePasswordPage() {
  const router = useRouter();
  const handleSave = () => {
    alert("Saved!");
    router.push(PATH.login);
  };
  //
  return (
    <>
      <Header title="Update password" />
      <div className="container-fluid mt-4">
        <main className="scroll-view">
          <FormBuilder.Root
            title="Fill in the form details below"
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
          </FormBuilder.Root>
        </main>
        <footer className="flex-center-end content-fluid fixed bottom-0 flex gap-4 border-t bg-white p-4">
          <Button onClick={handleSave} className="flex items-center gap-2">
            <CheckIcon size={24} />
            Save
          </Button>
        </footer>
      </div>
    </>
  );
}
