import { Button, buttonVariants } from "@/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="h-dvh flex justify-center items-center">
      <div className="rounded-2xl h-200 w-170 shadow-2xl bg-white">
        <h2 className="text-2xl flex justify-center mt-10 font-semibold">
          Log in to your account
        </h2>
        <FieldGroup className="mx-10 mt-30 w-150 flex space-y-5">
          <Field>
            <FieldLabel className="text-2xl">Email</FieldLabel>
            <Input
              placeholder="Enter your email"
              type="email"
              className="h-12 "
            />
          </Field>

          <Field>
            <FieldLabel className="text-2xl">Password</FieldLabel>
            <Input
              placeholder="Enter your password"
              type="password"
              className="h-12 "
            />
          </Field>
          <div>
            <Field className="mt-15">
              <Link
                href="/home"
                className={buttonVariants({ className: "h-15 text-xl" })}
              >
                Login
              </Link>
            </Field>
            <div className="flex flex-row">
              <FieldLegend className="self-baseline text-lg">
                Don't have an account yet?
              </FieldLegend>
              <Button
                className="h-12 text-md self-baseline text-black/80"
                variant="link"
              >
                <Link href={"/register"}>Register here</Link>
              </Button>
            </div>
          </div>
        </FieldGroup>
      </div>
    </div>
  );
};

export default page;
