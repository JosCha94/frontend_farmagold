// 'use client'
// import { useState } from 'react';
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
  dataEnvio: DataEnvio;
  setDataEnvio: (data: DataEnvio) => void;
}


export default function FormEnvio({ dataEnvio, setDataEnvio }: Props) {

  return (
    <div className='flex flex-col gap-10 mt-20'>
      <h3>Datos de Envio</h3>
      <p className='text-14 my-20'>Complete y verifique los datos para el envio del pedido</p>

      <Select
        onValueChange={(id) => {
          const departamento = departamentos.ubigeo_departamentos.find(dep => dep.id.toString() === id);
          if (departamento) {
            setDataEnvio({ ...dataEnvio, departamento: { id: departamento.id, nombre: departamento.departamento } });
          }
        }}>
        <SelectTrigger className="w-full h-40">
          <SelectValue placeholder="Departamentos" />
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
            setDataEnvio({ ...dataEnvio, provincia: { id: provincia.id, nombre: provincia.provincia } });
          }
        }}>
        <SelectTrigger className="w-full h-40">
          <SelectValue placeholder="Provincias" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>PROVINCIAS</SelectLabel>
            {provincias.ubigeo_provincias
              .filter((provincia) => provincia.departamento_id === Number(dataEnvio.departamento.id))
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
            setDataEnvio({ ...dataEnvio, distrito: { id: distrito.id, nombre: distrito.distrito } });
          }
        }}>
        <SelectTrigger className="w-full h-40">
          <SelectValue placeholder="Distritos" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>DISTRITOS</SelectLabel>
            {distritos.ubigeo_distritos
              .filter((distrito) => distrito.provincia_id === Number(dataEnvio.provincia.id))
              .map((distrito) => (
                <SelectItem key={distrito.id} value={distrito.id.toString()}>
                  {distrito.distrito}
                </SelectItem>
              ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      <Input
        type="text"
        placeholder="Direccion de envio"
        className="h-40"
        value={dataEnvio.direccion}
        onChange={e => {
          const value = e.target.value;
          const sanitizedValue = value.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ.,-\s]/g, "");
          const updatedForm = { ...dataEnvio, direccion: e.target.value = sanitizedValue };
          setDataEnvio(updatedForm);
        }}
      />
      <Input
        type="text"
        placeholder="Referencia"
        className="h-40"
        value={dataEnvio.referencia}
        onChange={e => {
          const value = e.target.value;
          const sanitizedValue = value.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ.,-\s]/g, "");
          const updatedForm = { ...dataEnvio, referencia: e.target.value = sanitizedValue };
          setDataEnvio(updatedForm);
        }}
      />
      <Input type="tel"
        placeholder="telefono"
        className="h-40"
        value={dataEnvio.telefono}
        onChange={e => {
          const value = e.target.value;
          const sanitizedValue = value.replace(/[^0-9\-]/g, "");
          const updatedForm = { ...dataEnvio, telefono: e.target.value = sanitizedValue };
          setDataEnvio(updatedForm);
        }}
      />
    </div>
  )
}

