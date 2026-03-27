"use client";
import Container from "@/components/Container";
import { ProgramBanner } from "@/components/ListProgram/Banner";
import React from "react";

const TermsPage = () => {
  return (
    <Container>
      <div className="flex flex-col w-full">
        <ProgramBanner
          title={`Chính sách`}
          description={`Quy định & Điều khoản`}
        />
        <div className="container py-[85px]">
          <h2>Terms and Conditions</h2>
          <p>
            Welcome to our website. By accessing and using this website, you
            accept and agree to be bound by the following terms and conditions:
          </p>
          <ul>
            <li>
              Term 1: Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </li>
            <li>
              Term 2: Sed do eiusmod tempor incididunt ut labore et dolore magna
              aliqua.
            </li>
            <li>
              Term 3: Ut enim ad minim veniam, quis nostrud exercitation ullamco
              laboris nisi ut aliquip ex ea commodo consequat.
            </li>
            <li>
              Term 4: Duis aute irure dolor in reprehenderit in voluptate velit
              esse cillum dolore eu fugiat nulla pariatur.
            </li>
          </ul>
          <p>
            Please read these terms and conditions carefully before using our
            website. If you do not agree to these terms and conditions, you
            should not use this website.
          </p>
        </div>
      </div>
    </Container>
  );
};

export default TermsPage;
