import type { BookingData } from "../BookingWizard";
import { neighborhoods } from "@/data/content";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface StepTutorInfoProps {
  data: BookingData;
  updateData: (field: keyof BookingData, value: string | string[]) => void;
  errors: Record<string, string>;
}

export function StepTutorInfo({ data, updateData, errors }: StepTutorInfoProps) {
  const formatPhone = (value: string) => {
    // Remove non-digits
    const digits = value.replace(/\D/g, "");
    
    // Format as (XX) XXXXX-XXXX
    if (digits.length <= 2) {
      return digits;
    } else if (digits.length <= 7) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    } else {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    updateData("tutorPhone", formatted);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
          Seus dados
        </h3>
        <p className="text-muted-foreground text-sm">
          Precisamos de algumas informações para entrar em contato
        </p>
      </div>

      {/* Name */}
      <div className="space-y-2">
        <Label htmlFor="tutorName">Seu nome *</Label>
        <Input
          id="tutorName"
          placeholder="Digite seu nome completo"
          value={data.tutorName}
          onChange={(e) => updateData("tutorName", e.target.value)}
          maxLength={100}
        />
        {errors.tutorName && (
          <p className="text-destructive text-sm">{errors.tutorName}</p>
        )}
      </div>

      {/* Phone */}
      <div className="space-y-2">
        <Label htmlFor="tutorPhone">WhatsApp / Telefone *</Label>
        <Input
          id="tutorPhone"
          type="tel"
          placeholder="(47) 99999-9999"
          value={data.tutorPhone}
          onChange={handlePhoneChange}
          maxLength={16}
        />
        {errors.tutorPhone && (
          <p className="text-destructive text-sm">{errors.tutorPhone}</p>
        )}
      </div>

      {/* Neighborhood */}
      <div className="space-y-2">
        <Label htmlFor="tutorNeighborhood">Bairro *</Label>
        <Select
          value={data.tutorNeighborhood}
          onValueChange={(value) => updateData("tutorNeighborhood", value)}
        >
          <SelectTrigger id="tutorNeighborhood">
            <SelectValue placeholder="Selecione seu bairro" />
          </SelectTrigger>
          <SelectContent>
            {neighborhoods.map((neighborhood) => (
              <SelectItem key={neighborhood} value={neighborhood}>
                {neighborhood}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.tutorNeighborhood && (
          <p className="text-destructive text-sm">{errors.tutorNeighborhood}</p>
        )}
      </div>

      {/* Observations */}
      <div className="space-y-2">
        <Label htmlFor="observations">Observações (opcional)</Label>
        <Textarea
          id="observations"
          placeholder="Alguma informação importante sobre seu pet? (comportamento, alergias, etc.)"
          rows={3}
          value={data.observations}
          onChange={(e) => updateData("observations", e.target.value)}
          maxLength={500}
        />
      </div>
    </div>
  );
}
