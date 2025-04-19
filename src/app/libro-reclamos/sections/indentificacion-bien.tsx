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

interface IndentificacionBienProps {
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  handleSelectChange: (id: string, value: string) => void;
}
export default function IndentificacionBien({ handleInputChange, handleSelectChange }: IndentificacionBienProps) {

  return (
    <div className='mt-60'>
      <h2 className="font-SourceSansPro font-semibold text-26 text-green">
        2. Identificación del bien contratado
      </h2>
      <div className="mt-40 grid md:grid-cols-2 grid-cols-1 gap-x-10 gap-y-30" >
        <div className="grid w-full items-center gap-1.5 [&_button]:h-45">
          <Label htmlFor="mayor" className='font-SourceSansPro font-semibold text-16  text-green'>Tipo de bien*</Label>
          <Select
            onValueChange={(value) => handleSelectChange('tipo_bien', value)}
            required>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel />
                <SelectItem value="op1">Op1</SelectItem>
                <SelectItem value="op2">Op2</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="monto" className='font-SourceSansPro font-semibold text-16  text-green'>Monto reclamado*</Label>
          <Input id="monto" type="text" required className='h-45'
            onChange={(e) => {
              const value = e.target.value;
              const sanitizedValue = value.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ.,\s]/g, "");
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
          <Label htmlFor="proyecto" className='font-SourceSansPro font-semibold text-16  text-green'>Seleccionar proyecto*</Label>
          <Select
            onValueChange={(value) => handleSelectChange('proyecto', value)}
            required
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel />
                <SelectItem value="op1">Op1</SelectItem>
                <SelectItem value="op2">Op2</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}