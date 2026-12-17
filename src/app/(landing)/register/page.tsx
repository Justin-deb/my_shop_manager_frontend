import { Button, buttonVariants } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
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
          Create an account
        </h2>
        <FieldGroup className="mx-10 mt-5 w-150 flex gap-1">
          <div className="flex gap-5">
            <Field>
              <FieldLabel className="text-xl">First name</FieldLabel>
              <Input
                placeholder="Enter your first name"
                type="text"
                className="h-12"
              />
            </Field>
            <Field>
              <FieldLabel className="text-xl">Second name</FieldLabel>
              <Input
                placeholder="Enter your second name"
                type="text"
                className="h-12"
              />
              <FieldDescription>Optional</FieldDescription>
            </Field>
          </div>
          <div className="flex flex-col gap-5">
            <Field>
            <FieldLabel className="text-xl">Last name</FieldLabel>
            <div className="flex gap-3">
                <Input
                placeholder="First"
                type="text"
                className="h-12"
                />
                <Input
                placeholder="Second"
                type="text"
                className="h-12"
                />
            </div>
          </Field>
          <Field>
            <FieldLabel className="text-xl">Email</FieldLabel>
            <Input
              placeholder="Enter your email"
              type="email"
              className="h-12"
            />
          </Field>

          <Field>
            <FieldLabel className="text-xl">Password</FieldLabel>
            <Input
              placeholder="Enter your password"
              type="password"
              className="h-12"
            />
          </Field>

          <Field>
            <FieldLabel className="text-xl">Repeat your password</FieldLabel>
            <Input
              placeholder="Enter your password"
              type="password"
              className="h-12"
            />
          </Field>
          <div>
            <Field className="mt-10">
              <Link
                href="/home"
                className={buttonVariants({ className: "h-15 text-xl" })}
              >
                Register
              </Link>
            </Field>
            <div className="flex flex-row ">
              <FieldLegend className="self-baseline text-lg">
                Have an account?
              </FieldLegend>
              <Button
                className="h-12 text-md self-baseline text-black/80"
                variant="link"
              >
                <Link href={"/login"}>Login here</Link>
              </Button>
            </div>
          </div>
          </div>
        </FieldGroup>
      </div>
    </div>
  );
};

export default page;
