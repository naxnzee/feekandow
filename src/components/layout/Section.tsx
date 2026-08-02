"use client";

import { ReactNode } from "react";
import Container from "./Container";
import Reveal from "@/components/ui/Reveal";

type SectionProps = {
  id?: string;
  children: ReactNode;
};

export default function Section({ id, children }: SectionProps) {
  return (
    <section id={id} className="py-20 lg:py-28">
      <Container>
        <Reveal>
          {children}
        </Reveal>
      </Container>
    </section>
  );
}