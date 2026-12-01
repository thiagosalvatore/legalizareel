import React from "react";
import { Button, PinCard, Swap } from "../../../themes/legalizaobra-remotion";

export const JosePinCard: React.FC<{ address?: React.ReactNode; area?: React.ReactNode; added?: number; children?: React.ReactNode }> = ({
  address = "Rua Presidente Juscelino, 930",
  area = "210 m²",
  added = Infinity,
  children,
}) => (
  <PinCard address={address} place="Castelo · Campinas" owner="Jose Carlos Mendes" area={area}>
    {children}
    <Button variant="secondary">
      <Swap at={[added]} values={["Adicionar ao CRM", "Adicionado ✓"]} />
    </Button>
  </PinCard>
);
