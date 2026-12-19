'use client'
import { Button, buttonVariants } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { IoChevronBackOutline } from "react-icons/io5";

const page = () => {
  const router = useRouter();

  const handlenavigation = () =>{
    router.push('/home/shop');
  }
  return (
    <>
      <Button
        className="h-12 text-md self-baseline text-black/80 "
        variant="link"
      >
        <Link
          href={"/home/shop"}
          className="text-[#009BD1]/90 flex items-center gap-1"
        >
          <IoChevronBackOutline className=" text-[#009BD1]/90 pt-0.5" />
          Back to shops
        </Link>
      </Button>
      <h2 className="text-center text-4xl py-8"> Create shop</h2>
      <div className=" w-full flex justify-around pb-15">
        <div className="w-200 pb-10 shadow-2xl rounded-xl border-2">
          <FieldGroup className="px-10 pt-10 w-full flex space-y-5">
            <Field>
              <FieldLabel className="text-2xl">Shop name</FieldLabel>
              <Input
                placeholder="Enter your shop's name"
                type="text"
                className="h-12 "
              />
            </Field>
            <Field>
              <FieldLabel className="text-2xl">Address</FieldLabel>
              <Input
                placeholder="Enter your shop's address"
                type="text"
                className="h-12 "
              />
            </Field>
            <Field>
              <FieldLabel className="text-2xl">Phone number</FieldLabel>
              <Input
                placeholder="Enter your shop's phone number"
                type="tel"
                className="h-12 "
              />
            </Field>
            <Field>
              <FieldLabel className="text-2xl">Email</FieldLabel>
              <Input
                placeholder="Enter your shop's email"
                type="email"
                className="h-12 "
              />
            </Field>
            <Field>
              <FieldLabel className="text-2xl">Picture</FieldLabel>
              <Input
                placeholder="Enter your shop's picture URL"
                type="url"
                className="h-12 "
              />
            </Field>
            <Field className="pt-2">
              <Button
                className="h-15 text-xl self-baseline text-white bg-[#1E78D6] hover:bg-[#4492F1]"
                variant="default"
                onClick={(e) =>{
                  e.preventDefault();
                  return handlenavigation();
                }}
              >
                Create Shop
              </Button>
            </Field>
          </FieldGroup>
        </div>
      </div>
    </>
  );
};

export default page;
