'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { TRIPS } from '@/lib/trips'

type BookingStep = 1 | 2 | 3

export default function BookPage() {
  const params = useParams()
  const router = useRouter()
  const trip = TRIPS.find((t) => t.id === params.tripId)
  const [step, setStep] = useState<BookingStep>(1)
  const [form, setForm] = useState({
    name: '',
    email: '',
    travelers: 1,
    startDate: '',
    endDate: '',
    notes: '',
  })
  const [isProcessing, setIsProcessing] = useState(false)

  if (!trip) {
    return (
      <div className="h-screen flex items-center justify-center" style={{ color: 'var(--muted)' }}>
        Trip not found.{' '}
        <button
          className="ml-2 underline cursor-pointer"
          style={{ color: 'var(--gold)' }}
          onClick={() => router.push('/results')}
        >
          Go back
        </button>
      </div>
    )
  }

  const totalPrice = trip.pricePerPerson * form.travelers
  const totalDisplay = `$${totalPrice.toLocaleString()}`

  const handlePayment = async () => {
    setIsProcessing(true)
    await new Promise((r) => setTimeout(r, 2000))
    setIsProcessing(false)
    router.push(`/dashboard?booking=demo&trip=${trip.id}`)
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Header */}
      <div
        className="px-14 py-6 flex items-center justify-between"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <div
          className="text-[17px] tracking-[0.2em] uppercase"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--gold)' }}
        >
          Voie
        </div>
        <div className="flex items-center gap-6">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-medium"
                style={{
                  background: s <= step ? 'var(--gold)' : 'transparent',
                  color: s <= step ? '#0c0b09' : 'var(--muted)',
                  border: `1px solid ${s <= step ? 'var(--gold)' : 'var(--border)'}`,
                }}
              >
                {s}
              </div>
              <span
                className="text-[12px] tracking-[0.06em]"
                style={{ color: s === step ? 'var(--text)' : 'var(--muted)' }}
              >
                {s === 1 ? 'Review' : s === 2 ? 'Details' : 'Payment'}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[640px] mx-auto px-8 py-12">
        {/* Step 1: Review */}
        {step === 1 && (
          <div style={{ animation: 'fadeUp 0.4s ease forwards' }}>
            <div
              className="h-[140px] flex items-center justify-center text-[48px] rounded-sm mb-8"
              style={{ background: trip.gradient }}
            >
              {trip.emoji}
            </div>
            <div
              className="text-[10px] tracking-[0.16em] uppercase mb-2"
              style={{ color: 'var(--gold)' }}
            >
              {trip.tag}
            </div>
            <h2
              className="text-[32px] font-normal mb-1"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
            >
              {trip.title}
            </h2>
            <p className="text-[13px] mb-8" style={{ color: 'var(--muted)' }}>
              {trip.location} · {trip.duration}
            </p>

            {trip.itinerary.map((day, i) => (
              <div
                key={i}
                className="flex gap-4 py-3"
                style={{ borderBottom: i < trip.itinerary.length - 1 ? '1px solid var(--border)' : 'none' }}
              >
                <span className="text-[10px] tracking-[0.12em] uppercase w-16 shrink-0 pt-[2px]" style={{ color: 'var(--muted)' }}>
                  {day.label}
                </span>
                <span className="text-[14px] font-light leading-[1.6]" style={{ color: 'var(--text)' }}>
                  {day.description}
                </span>
              </div>
            ))}

            <div className="flex items-center justify-between mt-10 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
              <div>
                <span className="text-[11px] uppercase tracking-[0.1em]" style={{ color: 'var(--muted)' }}>
                  From
                </span>
                <div style={{ fontFamily: 'var(--font-display)', color: 'var(--text)', fontSize: '26px' }}>
                  {trip.priceDisplay} <span className="text-[13px] font-light" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted)' }}>/ person</span>
                </div>
              </div>
              <button
                className="px-8 py-4 text-[14px] font-medium cursor-pointer transition-all duration-200 hover:opacity-90"
                style={{ background: 'var(--gold)', color: '#0c0b09', border: 'none', fontFamily: 'var(--font-body)' }}
                onClick={() => setStep(2)}
              >
                Looks right →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Traveler Details */}
        {step === 2 && (
          <div style={{ animation: 'fadeUp 0.4s ease forwards' }}>
            <h2
              className="text-[28px] font-normal mb-2"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
            >
              Who&apos;s traveling?
            </h2>
            <p className="text-[14px] font-light mb-10" style={{ color: 'var(--muted)' }}>
              Just the basics — we&apos;ll handle the rest.
            </p>

            <div className="flex flex-col gap-6">
              {[
                { label: 'Full name', key: 'name', type: 'text', placeholder: 'Lead traveler' },
                { label: 'Email', key: 'email', type: 'email', placeholder: 'you@email.com' },
                { label: 'Number of travelers', key: 'travelers', type: 'number', placeholder: '1' },
                { label: 'Start date', key: 'startDate', type: 'date', placeholder: '' },
                { label: 'End date', key: 'endDate', type: 'date', placeholder: '' },
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-[10px] tracking-[0.14em] uppercase mb-2" style={{ color: 'var(--muted)' }}>
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.key as keyof typeof form]}
                    onChange={(e) => setForm((prev) => ({
                      ...prev,
                      [field.key]: field.type === 'number' ? Number(e.target.value) || 1 : e.target.value,
                    }))}
                    className="w-full px-4 py-3 text-[15px] font-light outline-none transition-[border-color] duration-[180ms] rounded-sm"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border)',
                      color: 'var(--text)',
                      fontFamily: 'var(--font-body)',
                    }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--gold)' }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border)' }}
                  />
                </div>
              ))}

              <div>
                <label className="block text-[10px] tracking-[0.14em] uppercase mb-2" style={{ color: 'var(--muted)' }}>
                  Special notes (optional)
                </label>
                <textarea
                  placeholder="Anything we should know..."
                  value={form.notes}
                  onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                  className="w-full px-4 py-3 text-[15px] font-light outline-none transition-[border-color] duration-[180ms] rounded-sm resize-none h-24"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                    fontFamily: 'var(--font-body)',
                  }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--gold)' }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border)' }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between mt-10 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
              <button
                className="text-[13px] cursor-pointer transition-colors duration-200 hover:text-[var(--text)]"
                style={{ background: 'none', border: 'none', color: 'var(--muted)', fontFamily: 'var(--font-body)' }}
                onClick={() => setStep(1)}
              >
                ← Back
              </button>
              <button
                className="px-8 py-4 text-[14px] font-medium cursor-pointer transition-all duration-200 hover:opacity-90 disabled:opacity-40"
                style={{ background: 'var(--gold)', color: '#0c0b09', border: 'none', fontFamily: 'var(--font-body)' }}
                onClick={() => setStep(3)}
                disabled={!form.name || !form.email}
              >
                Continue to payment →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Payment */}
        {step === 3 && (
          <div style={{ animation: 'fadeUp 0.4s ease forwards' }}>
            <h2
              className="text-[28px] font-normal mb-2"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
            >
              Complete your booking
            </h2>
            <p className="text-[14px] font-light mb-10" style={{ color: 'var(--muted)' }}>
              Secure checkout powered by Stripe.
            </p>

            {/* Order summary */}
            <div className="p-6 mb-8 rounded-sm" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <div className="flex justify-between mb-3">
                <span className="text-[13px] font-light" style={{ color: 'var(--muted)' }}>{trip.title} · {trip.duration}</span>
                <span className="text-[13px]" style={{ color: 'var(--text)' }}>{trip.priceDisplay}</span>
              </div>
              <div className="flex justify-between mb-3">
                <span className="text-[13px] font-light" style={{ color: 'var(--muted)' }}>Travelers</span>
                <span className="text-[13px]" style={{ color: 'var(--text)' }}>×{form.travelers}</span>
              </div>
              <div className="flex justify-between pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                <span className="text-[13px] font-medium" style={{ color: 'var(--text)' }}>Total</span>
                <span className="text-[20px] font-normal" style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}>
                  {totalDisplay}
                </span>
              </div>
            </div>

            {/* Stripe placeholder */}
            <div
              className="p-6 mb-8 rounded-sm flex items-center justify-center h-[120px] text-[13px]"
              style={{ border: '1px dashed var(--border)', color: 'var(--muted)' }}
            >
              Stripe Elements will be embedded here
            </div>

            <div className="flex items-center justify-between">
              <button
                className="text-[13px] cursor-pointer transition-colors duration-200 hover:text-[var(--text)]"
                style={{ background: 'none', border: 'none', color: 'var(--muted)', fontFamily: 'var(--font-body)' }}
                onClick={() => setStep(2)}
              >
                ← Back
              </button>
              <button
                className="px-8 py-4 text-[14px] font-medium cursor-pointer transition-all duration-200 hover:opacity-90 disabled:opacity-40"
                style={{ background: 'var(--gold)', color: '#0c0b09', border: 'none', fontFamily: 'var(--font-body)' }}
                onClick={handlePayment}
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing...' : 'Complete booking'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
