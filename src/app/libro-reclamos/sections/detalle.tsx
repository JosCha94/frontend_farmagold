
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

interface DetalleProps {
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}
export default function Detalle({ handleInputChange }: DetalleProps) {
  return (
    <div className='mt-60'>
      <h2 className="font-SourceSansPro font-semibold text-26 text-green">
        3. Detalle de la reclamación
      </h2>
      <div className="mt-25 grid gap-x-10 gap-y-30" >
        <RadioGroup className='flex gap-x-40 ml-38' defaultValue="reclamo"
          onValueChange={(value) => {
            handleInputChange({
              target: {
                id: "tipo_reclamo", // Clave para identificar este campo en el estado
                value, // Valor seleccionado
              },
            } as React.ChangeEvent<HTMLInputElement>);
          }}
          required
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem className='w-24 h-24' value="reclamo" id="r1" />
            <Label className='font-SourceSansPro font-semibold text-16 text-green' htmlFor="r1">Reclamo</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem className='w-24 h-24' value="queja" id="r2" />
            <Label className='font-SourceSansPro font-semibold text-16 text-green' htmlFor="r2">Queja</Label>
          </div>
        </RadioGroup>
        <div className="grid w-full gap-1.5">
          <Label className='font-SourceSansPro font-semibold text-16 text-green' htmlFor="detalle">Detalle*</Label>
          <Textarea placeholder="Type your message here." id="detalle" onChange={(e) => {
            const value = e.target.value;
            const sanitizedValue = value.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ.,\s-]/g, "");
            e.target.value = sanitizedValue;
            handleInputChange({
              target: {
                id: e.target.id,
                value: sanitizedValue,
              },
            } as React.ChangeEvent<HTMLInputElement>);
          }}
            required
          />
        </div>
        <div className="grid w-full gap-1.5">
          <Label className='font-SourceSansPro font-semibold text-16 text-green' htmlFor="peticion">Petición*</Label>
          <Textarea placeholder="Type your message here." id="peticion" onChange={(e) => {
            const value = e.target.value;
            const sanitizedValue = value.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ.,\s-]/g, "");
            e.target.value = sanitizedValue;
            handleInputChange({
              target: {
                id: e.target.id,
                value: sanitizedValue,
              },
            } as React.ChangeEvent<HTMLInputElement>);
          }}
            required
          />
        </div>
        <div className="grid w-full items-center gap-1.5">
          <Label className='font-SourceSansPro font-semibold text-16 text-green'
            htmlFor="archivo">Documento adjunto</Label>
          <Input id="archivo" className='h-45 text-16' type="file" onChange={handleInputChange} />
        </div>
        <div className="flex items-center space-x-2 mt-8">
          <Checkbox id="terms" className='w-20 h-20 !border-1 !border-solid border-green' required />

          <label
            htmlFor="terms"
            className="font-SourceSansPro font-regular text-18 text-green leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            He leído y acepto las condiciones de privacidad y tratamiento de mis datos personales
          </label>
        </div>
        <p className='font-SourceSansPro font-regular text-18 text-green mt-30'>
          **Al brindar su correo electrónico, usted autoriza que, cualquier comunicación referente al reclamo se realice a través del mismo medio.
          ***El tratamiento de sus datos personales en este portal tiene por finalidad gestionar de manera correcta los datos consignados en el reclamo o queja, conforme a las disposiciones legales aplicables.
        </p>
        <Button
          className="mt-40 md:w-402 w-full h-47 mx-auto"
        >
          Enviar
        </Button>
      </div>
    </div>
  )
}
