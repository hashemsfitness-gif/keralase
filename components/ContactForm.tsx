'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, Loader2, Send } from 'lucide-react'
import { supabase } from '@/lib/supabaseClient'
import { Input, Textarea, Select } from '@/components/ui/Input'
import Button from '@/components/ui/Button'

interface FormData {
  name: string
  phone: string
  email: string
  message: string
  clinic: string
  contactMethod: string
}

const initialForm: FormData = {
  name: '',
  phone: '',
  email: '',
  message: '',
  clinic: '',
  contactMethod: '',
}

const clinicOptions = [
  { value: '', label: 'Välj klinik' },
  { value: 'Malmö', label: 'Malmö — Östra Varvsgatan 38' },
  { value: 'Göteborg', label: 'Göteborg — Munkebäck Allé 16' },
  { value: 'Jönköping', label: 'Jönköping — Kämpeavenyn 25' },
  { value: 'Värnamo', label: 'Värnamo — Malmövägen 12' },
]

const contactMethodOptions = [
  { value: '', label: 'Föredragen kontaktmetod' },
  { value: 'Email', label: 'E-post' },
  { value: 'Phone', label: 'Telefon' },
  { value: 'SMS', label: 'SMS' },
]

export default function ContactForm({ title = 'Skicka ett meddelande' }: { title?: string }) {
  const [form, setForm] = useState<FormData>(initialForm)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {}
    if (!form.name.trim()) newErrors.name = 'Namn krävs'
    if (!form.phone.trim()) newErrors.phone = 'Telefon krävs'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = 'Giltig e-post krävs'
    if (!form.clinic) newErrors.clinic = 'Välj en klinik'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      const { error } = await supabase.from('leads').insert([
        {
          name: form.name,
          phone: form.phone,
          email: form.email,
          message: form.message,
          clinic: form.clinic,
          contact_method: form.contactMethod,
          created_at: new Date().toISOString(),
        },
      ])
      if (error) throw error
      setSuccess(true)
      setForm(initialForm)
    } catch (err) {
      console.error('Submission error:', err)
      alert('Något gick fel. Försök igen eller kontakta oss på WhatsApp.')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {success ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-16 text-center gap-4"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <CheckCircle size={32} className="text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-white">Tack för ditt meddelande!</h3>
            <p className="text-text-muted max-w-sm">
              Vi återkommer till dig inom 24 timmar. Du kan också nå oss direkt på WhatsApp.
            </p>
            <button
              onClick={() => setSuccess(false)}
              className="mt-4 text-sm text-gold hover:text-gold-light transition-colors underline underline-offset-4"
            >
              Skicka ett nytt meddelande
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >
            <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input
                label="Namn *"
                placeholder="Ditt namn"
                value={form.name}
                onChange={handleChange('name')}
                error={errors.name}
              />
              <Input
                label="Telefon *"
                type="tel"
                placeholder="+46 700 000 000"
                value={form.phone}
                onChange={handleChange('phone')}
                error={errors.phone}
              />
            </div>

            <Input
              label="E-post *"
              type="email"
              placeholder="din@email.se"
              value={form.email}
              onChange={handleChange('email')}
              error={errors.email}
            />

            <Select
              label="Klinik *"
              options={clinicOptions}
              value={form.clinic}
              onChange={handleChange('clinic')}
              error={errors.clinic}
            />

            <Select
              label="Föredragen kontaktmetod"
              options={contactMethodOptions}
              value={form.contactMethod}
              onChange={handleChange('contactMethod')}
            />

            <Textarea
              label="Meddelande"
              placeholder="Berätta om din önskan eller fråga..."
              value={form.message}
              onChange={handleChange('message')}
            />

            <Button type="submit" variant="gold" size="lg" disabled={loading} fullWidth>
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Skickar...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Skicka meddelande
                </>
              )}
            </Button>

            <p className="text-xs text-text-muted text-center">
              * Obligatoriska fält. Vi svarar inom 24 timmar.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
