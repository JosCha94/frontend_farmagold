'use client'
import { Input } from '@/components/ui/input'
import { Label } from '@radix-ui/react-label'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useEffect, useState } from 'react'
interface IndentificacionConsumidorProps {
  formLibro: { [key: string]: string | null };
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  handleSelectChange: (id: string, value: string) => void;
  handleAdultoChange: (value: string) => void;
}
export default function IndentificacionConsumidor({ formLibro, handleInputChange, handleSelectChange, handleAdultoChange }: IndentificacionConsumidorProps) {

  interface CountryData {
    country: string;
    cities: string[];
  }

  const [adulto, setAdulto] = useState('si')
  const [countries, setCountries] = useState<CountryData[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [cities, setCities] = useState<string[]>([]);
  const [selectedCities, setSelectedCities] = useState<string>("");

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await fetch("https://countriesnow.space/api/v0.1/countries");
        const data = await res.json();
        setCountries(data.data);
      } catch (error) {
        console.error("Error fetching countries:", error);
      }
    };

    fetchCountries();
  }, []);

  const handleCountryChange = async (value: string) => {
    setSelectedCountry(value);
    const found = countries.find((c) => c.country === value);
    setCities(found?.cities || []);
  };

  return (
    <div className="mt-40">
      <h2 className="font-SourceSansPro font-semibold text-26 text-green">
        1. Identificación del consumidor reclamante
      </h2>
      <div className="mt-40 grid md:grid-cols-3 grid-cols-1 gap-x-10 gap-y-30" >
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="nombres" className='font-SourceSansPro font-semibold text-16  text-green'>Nombres completos*</Label>
          <Input id="nombres" type="text" required className='h-45'
            onChange={(e) => {
              const value = e.target.value;
              const sanitizedValue = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
              e.target.value = sanitizedValue;
              handleInputChange({
                target: {
                  id: e.target.id,
                  value: sanitizedValue,
                },
              } as React.ChangeEvent<HTMLInputElement>);
            }}
          />
        </div>
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="apellido_p" className='font-SourceSansPro font-semibold text-16  text-green'>Apellido Paterno*</Label>
          <Input id="apellido_p" type="text" required className='h-45'
            onChange={(e) => {
              const value = e.target.value;
              const sanitizedValue = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
              e.target.value = sanitizedValue;
              handleInputChange({
                target: {
                  id: e.target.id,
                  value: sanitizedValue,
                },
              } as React.ChangeEvent<HTMLInputElement>);
            }} />
        </div>
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="apellido_m" className='font-SourceSansPro font-semibold text-16  text-green'>Apellido Materno*</Label>
          <Input id="apellido_m" type="text" required className='h-45'
            onChange={(e) => {
              const value = e.target.value;
              const sanitizedValue = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
              e.target.value = sanitizedValue;
              handleInputChange({
                target: {
                  id: e.target.id,
                  value: sanitizedValue,
                },
              } as React.ChangeEvent<HTMLInputElement>);
            }} />
        </div>
        <div className="grid w-full items-center gap-1.5 [&_button]:h-45">
          <Label htmlFor="mayor" className='font-SourceSansPro font-semibold text-16  text-green'>¿Eres mayor de edad?*</Label>
          <Select defaultValue="si"
            onValueChange={(value) => {
              setAdulto(value);
              handleAdultoChange(value);
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel />
                <SelectItem value="si">Si</SelectItem>
                <SelectItem value="no">No</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className='col-span-2 md:block hidden' />
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="nombres-apoderado" className='font-SourceSansPro font-semibold text-16  text-green'>Nombres del apoderado*</Label>
          <Input disabled={adulto != 'no'} id="nombres-apoderado" type="text" required className='h-45'
            value={adulto === 'si' ? '' : formLibro['nombres-apoderado'] ?? ''}
            onChange={(e) => {
              const value = e.target.value;
              const sanitizedValue = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
              e.target.value = sanitizedValue;
              handleInputChange({
                target: {
                  id: e.target.id,
                  value: sanitizedValue,
                },
              } as React.ChangeEvent<HTMLInputElement>);
            }}
          />
        </div>
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="direccion-apoderado" className='font-SourceSansPro font-semibold text-16  text-green'>Dirección del apoderado*</Label>
          <Input disabled={adulto != 'no'} id="direccion-apoderado" type="text" required className='h-45'
            value={adulto === 'si' ? '' : formLibro['direccion-apoderado'] ?? ''}
            onChange={(e) => {
              const value = e.target.value;
              const sanitizedValue = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
              e.target.value = sanitizedValue;
              handleInputChange({
                target: {
                  id: e.target.id,
                  value: sanitizedValue,
                },
              } as React.ChangeEvent<HTMLInputElement>);
            }}
          />
        </div>
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="telefono-apoderado" className='font-SourceSansPro font-semibold text-16  text-green'>Numero de teléfono del apoderado*</Label>
          <Input disabled={adulto != 'no'} id="telefono-apoderado" type="number" required className='h-45'
            value={adulto === 'si' ? '' : formLibro['telefono-apoderado'] ?? ''}
            onChange={(e) => {
              const value = e.target.value;
              if (/^\d*$/.test(value)) {
                handleInputChange(e);
              }
            }} />
        </div>
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="telefono" className='font-SourceSansPro font-semibold text-16  text-green'>Telefono | Celular*</Label>
          <Input disabled={adulto != 'si'} id="telefono" type="number" required className='h-45' value={adulto === 'no' ? '' : formLibro.telefono || ''}
            onChange={(e) => {
              const value = e.target.value;
              if (/^\d*$/.test(value)) {
                handleInputChange(e);
              }
            }} />
        </div>

        <div className="grid w-full items-center gap-1.5 relative">
          <Label htmlFor="email" className='font-SourceSansPro font-semibold text-16  text-green'>Correo*</Label>
          <Input id="email" type="email" className='h-45' pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$" required
            onInvalid={(e) => {
              (e.target as HTMLInputElement).setCustomValidity("Por favor, ingresa un correo electrónico válido.");
            }}
            onInput={(e) => {
              (e.target as HTMLInputElement).setCustomValidity("");
            }}
            onChange={(e) => {
              handleInputChange(e);
            }} />
        </div>
        <div className="grid w-full items-center gap-1.5 [&_button]:h-45">
          <Label htmlFor="mayor" className='font-SourceSansPro font-semibold text-16  text-green'>Doc. de identidad*</Label>
          <Select
            onValueChange={(value) => handleSelectChange('doc_identidad', value)}
            required
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel />
                <SelectItem value="DNI">DNI</SelectItem>
                <SelectItem value="CE">Carnet de extranjeria</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="grid w-full items-center gap-1.5 [&_button]:h-45">
          <Label htmlFor="mayor" className='font-SourceSansPro font-semibold text-16  text-green'>Pais*</Label>
          <Select
            value={selectedCountry}
            onValueChange={(value) => handleCountryChange(value)}
            required
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel />
                {countries.map((item, index) => (
                  <SelectItem key={index} value={item.country}>{item.country}</SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="grid w-full items-center gap-1.5 [&_button]:h-45">
          <Label htmlFor="mayor" className='font-SourceSansPro font-semibold text-16  text-green'>Ciudad*</Label>
          <Select
            value={selectedCities}
            onValueChange={(value) => setSelectedCities(value)}
            required
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel />
                {cities.map((item, index) => (
                  <SelectItem key={index} value={item}>{item}</SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div >
  )
}

