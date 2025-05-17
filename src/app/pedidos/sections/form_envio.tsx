'use client'
import { useState } from 'react';
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import departamentos from '@/lib/departamentos.json';
import provincias from '@/lib/provincias.json';
import distritos from '@/lib/distritos.json';

interface DataEnvio {
  direccion: string;
  referencia: string;
  departamento: { id: number; nombre: string };
  provincia: { id: number; nombre: string };
  distrito: { id: number; nombre: string };
  telefono: string;
}

interface Props {
  setDataEnvio: (data: DataEnvio) => void;
}


export default function FormEnvio({ dataEnvio, setDataEnvio }: Props) {
  const [selectedDepartamento, setSelectedDepartamento] = useState({ id: 0, nombre: '' });
  const [selectedProvincia, setSelectedProvincia] = useState({ id: 0, nombre: '' });
  const [selectedDistrito, setSelectedDistrito] = useState({ id: 0, nombre: '' });

  return (
    <div className='flex flex-col gap-10'>
      <Input
        type="text"
        placeholder="Direccion de envio"
        className="h-40"
        value={form.direccion}
        onChange={e => {
          const updatedForm = { ...dataEnvio, direccion: e.target.value };
          setDataEnvio(updatedForm);
        }}
      />
      <Input type="text" placeholder="Referencia" className="h-40" />
      <div className="grid grid-cols-3 gap-10">
        <Select
          onValueChange={(id) => {
            const departamento = departamentos.ubigeo_departamentos.find(dep => dep.id.toString() === id);
            if (departamento) {
              setSelectedDepartamento({ id: departamento.id, nombre: departamento.departamento });
            }
          }}>
          <SelectTrigger className="w-180 h-40">
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>DEPARTAMENTOS</SelectLabel>
              {departamentos.ubigeo_departamentos.map((departamento) => (
                <SelectItem key={departamento.id} value={departamento.id.toString()}>
                  {departamento.departamento}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select
          onValueChange={(id) => {
            const provincia = provincias.ubigeo_provincias.find(dep => dep.id.toString() === id);
            if (provincia) {
              setSelectedProvincia({ id: provincia.id, nombre: provincia.provincia });
            }
          }}>
          <SelectTrigger className="w-180 h-40">
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>PROVINCIAS</SelectLabel>
              {provincias.ubigeo_provincias
                .filter((provincia) => provincia.departamento_id === Number(selectedDepartamento.id))
                .map((provincia) => (
                  <SelectItem key={provincia.id} value={provincia.id.toString()}>
                    {provincia.provincia}
                  </SelectItem>
                ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select
          onValueChange={(id) => {
            const distrito = distritos.ubigeo_distritos.find(dis => dis.id.toString() === id);
            if (distrito) {
              setSelectedDistrito({ id: distrito.id, nombre: distrito.distrito });
            }
          }}>
          <SelectTrigger className="w-180 h-40">
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>DISTRITOS</SelectLabel>
              {distritos.ubigeo_distritos
                .filter((distrito) => distrito.provincia_id === Number(selectedProvincia.id))
                .map((distrito) => (
                  <SelectItem key={distrito.id} value={distrito.id.toString()}>
                    {distrito.distrito}
                  </SelectItem>
                ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Input type="tel" placeholder="telefono" className="h-40" />
      </div>
    </div>
  )
}

