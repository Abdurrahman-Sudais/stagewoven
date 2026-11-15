import { describe, expect, it } from 'vitest'
import { COMPANY_SIZES, CONTACT_TOPICS, leadPayload } from '../../lib/lead'

const base = { name: 'Ama Osei', email: 'ama@example.com', organisation: 'Northlight', role: 'Stage manager', plan: '', productions: '', message: 'Hello there, a question.', marketing: false }
const ctx = { pageUri: 'https://stagewoven.top/contact', pageName: 'Contact' }

describe('HubSpot payload', () => {
  it('sends company size on demo requests', () => {
    const p = leadPayload({ ...base, enquiryType: 'demo', companySize: COMPANY_SIZES[0] }, ctx)
    expect(p.fields.find((f) => f.name === 'company_size')?.value).toBe('1–10 people')
    expect(p.fields.some((f) => f.name === 'contact_topic')).toBe(false)
  })
  it('sends the topic on general enquiries', () => {
    const p = leadPayload({ ...base, enquiryType: 'general', topic: CONTACT_TOPICS[1] }, ctx)
    expect(p.fields.find((f) => f.name === 'contact_topic')?.value).toBe('Pilot programme')
    expect(p.fields.find((f) => f.name === 'enquiry_type')?.value).toBe('general')
  })
})
