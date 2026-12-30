"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { ChangePasswordForm } from "../components/ChangePasswordForm";
import { ProfileForm } from "../components/ProfileForm";
import { useAuthStore } from "../store/auth.store";

export default function SettingsPage() {
  const user = useAuthStore((state) => state.user);
  if (!user) return null;

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-3xl font-heading font-bold text-foreground">
        Settings
      </h1>

      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold leading-none">Profile</h2>
          <CardDescription>
            Your name appears on posts, comments and class lists.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileForm user={user} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold leading-none">Password</h2>
          <CardDescription>
            Changing it signs you out on your other devices.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChangePasswordForm />
        </CardContent>
      </Card>
    </div>
  );
}
